import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { assistantSystemPrompt } from "@/lib/assistant/knowledge";
import { guestHelp, publishedAnswer } from "@/lib/assistant/guestHelp";
import { checkDatesTool, runCheckDatesTool, weekendAnswer } from "@/lib/assistant/checkDates";
import { freeProviderNames, ProviderError, streamFreeReply } from "@/lib/assistant/freeModels";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MODEL = "claude-opus-5-5";
const MAX_TOOL_ROUNDS = 4;
const FALLBACK = `Sorry, I can't answer right now. Please message us on WhatsApp and we'll reply quickly: https://wa.me/${siteConfig.whatsapp}`;

// The browser sends the visible conversation: alternating user/assistant text, ending with the guest's message.
const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(2000) }))
    .min(1)
    .max(30),
});

// Light per-IP limit so one visitor can't run up the bill. Per server instance, so approximate.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

let client: Anthropic | null = null;

// Servers run on UTC; guests think in India time ("tonight", "this weekend").
function todayInIndia(): string {
  const now = new Date();
  const long = now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const iso = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // YYYY-MM-DD
  return `${long} (${iso})`;
}

// Health check: says which engine the chat would use, never any key.
export function GET() {
  const free = freeProviderNames();
  const provider = process.env.ANTHROPIC_API_KEY ? "anthropic" : free.length ? "free" : null;
  return Response.json({ configured: provider !== null, provider, free }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // Claude when an Anthropic key is set, otherwise free models (OpenRouter, Groq, Gemini: whichever have keys).
  const provider = process.env.ANTHROPIC_API_KEY ? "anthropic" : freeProviderNames().length ? "free" : null;

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });

  // Keep the last 12 turns, starting on a guest message; the last one must be the guest's.
  let history = parsed.data.messages.slice(-12);
  while (history.length && history[0].role !== "user") history = history.slice(1);
  if (!history.length || history[history.length - 1].role !== "user") {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  if (history[history.length - 1].content.length > 1000) {
    return Response.json({ error: "Message too long" }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const guestQuestion = history[history.length - 1].content;

  function reply(text: string, source: string) {
    return new Response(text, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Astbal-Reply": source },
    });
  }

  const answer = publishedAnswer(guestQuestion);
  if (answer) return reply(answer, "faq");
  if (/^is this weekend (free|available)[?!.]*$/i.test(guestQuestion)) {
    try {
      return reply(await weekendAnswer(), "calendar");
    } catch {
      return reply(guestHelp(guestQuestion), "booking-help");
    }
  }
  if (!provider) return reply(guestHelp(guestQuestion), "help");

  if (provider === "free") {
    // A failed stream can include a partial answer or a promise to check dates.
    // Only send a complete response or the appropriate guest help.
    let text = "";
    try {
      await streamFreeReply(`${assistantSystemPrompt}\n\nToday is ${todayInIndia()} in India.`, history, delta => { text += delta; });
      return reply(text.trim(), "model");
    } catch (err) {
      const reason = err instanceof ProviderError ? "upstream-" + err.status
        : err instanceof Error && err.name === "TimeoutError" ? "timeout" : "unavailable";
      console.warn("Chat fallback", reason);
      return reply(guestHelp(guestQuestion), "help-" + reason);
    }
  }

  client ??= new Anthropic();
  const anthropic = client;
  const messages: Anthropic.Beta.BetaMessageParam[] = history.map((m) => ({ role: m.role, content: m.content }));

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      const write = (text: string) => {
        controller.enqueue(encoder.encode(text));
        wrote = true;
      };

      try {
        for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
          let separated = !wrote;
          const turn = anthropic.beta.messages.stream({
            model: MODEL,
            max_tokens: 8000,
            output_config: { effort: "low" },
            // Re-run on a fallback model if this one declines; see the server-side fallback docs.
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            cache_control: { type: "ephemeral" },
            system: [
              { type: "text", text: assistantSystemPrompt },
              // Changes daily, so it sits after the cached knowledge.
              { type: "text", text: `Today is ${todayInIndia()} in India.` },
            ],
            tools: [{ ...checkDatesTool, eager_input_streaming: true }],
            messages,
          });

          turn.on("text", (delta) => {
            if (!separated) {
              write("\n\n");
              separated = true;
            }
            write(delta);
          });

          const message = await turn.finalMessage();
          if (message.stop_reason === "refusal") {
            if (!wrote) write(FALLBACK);
            break;
          }

          const toolUses = message.content.filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use");
          if (toolUses.length === 0) break;
          if (message.stop_reason === "max_tokens") throw new Error("Tool input cut off at max_tokens");
          if (round === MAX_TOOL_ROUNDS) throw new Error("Too many tool rounds");

          messages.push({ role: "assistant", content: message.content });
          const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
          for (const use of toolUses) {
            const result = await runCheckDatesTool(use.name, use.input);
            results.push({ type: "tool_result", tool_use_id: use.id, content: result.content, ...(result.isError && { is_error: true }) });
          }
          messages.push({ role: "user", content: results });
        }
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) console.error("Chat rate limited by the API");
        else if (err instanceof Anthropic.APIError) console.error(`Chat API error ${err.status}:`, err.message);
        else console.error("Chat error:", err);
        write(wrote ? `\n\n${FALLBACK}` : guestHelp(guestQuestion));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
