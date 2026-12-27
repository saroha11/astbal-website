import { runCheckDatesTool, checkDatesTool } from "@/lib/assistant/checkDates";
import { siteConfig } from "@/data/siteConfig";

// The chat runs on free models from whichever providers have a key set, tried in this order:
//   OPENROUTER_API_KEY  openrouter.ai        (free models: 50 requests/day until $10 of credits is bought)
//   GROQ_API_KEY        console.groq.com     (free, no card; limits are per model, so each model is tried in turn)
//   GEMINI_API_KEY      aistudio.google.com  (free, no card)
// When one is out of quota or down, the next one answers. Override the models with
// OPENROUTER_MODEL, GROQ_MODEL or GEMINI_MODEL (comma-separated).

const MAX_TOOL_ROUNDS = 4;
const COOLDOWN_MS = 10 * 60 * 1000; // skip a target for 10 minutes after it says "rate limited"

type Provider = { name: string; url: string; key: string; models: string[]; openrouter?: boolean };
// One thing to call: OpenRouter takes its whole model list in one request; the others take one model each.
type Target = { provider: Provider; models: string[]; id: string };

type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
type ChatMessage =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: ToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };

const tools = [
  {
    type: "function",
    function: { name: checkDatesTool.name, description: checkDatesTool.description, parameters: checkDatesTool.input_schema },
  },
];

function list(value: string | undefined, fallback: string[]): string[] {
  const items = value?.split(",").map((m) => m.trim()).filter(Boolean);
  return items?.length ? items : fallback;
}

function providers(): Provider[] {
  const env = process.env;
  const all: Provider[] = [];
  if (env.OPENROUTER_API_KEY) {
    const preferred = list(env.OPENROUTER_MODEL, []).filter(m => m.endsWith(":free"));
    all.push({
      name: "OpenRouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      key: env.OPENROUTER_API_KEY.trim(),
      models: [...preferred.slice(0, 2), "openrouter/free"],
      openrouter: true,
    });
  }
  if (env.GROQ_API_KEY) {
    all.push({
      name: "Groq",
      url: "https://api.groq.com/openai/v1/chat/completions",
      key: env.GROQ_API_KEY,
      models: list(env.GROQ_MODEL, ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]),
    });
  }
  if (env.GEMINI_API_KEY) {
    all.push({
      name: "Gemini",
      url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      key: env.GEMINI_API_KEY,
      models: list(env.GEMINI_MODEL, ["gemini-flash-latest"]),
    });
  }
  return all;
}

/** Names of the free providers that have a key set, in the order they're tried. */
export function freeProviderNames(): string[] {
  return providers().map((p) => p.name);
}

function targets(): Target[] {
  return providers().flatMap((p) =>
    p.openrouter
      ? [{ provider: p, models: p.models, id: p.name }]
      : p.models.map((m) => ({ provider: p, models: [m], id: `${p.name}:${m}` })),
  );
}

// Per server instance, so approximate; it only saves a wasted call to a provider that just refused.
const coolingUntil = new Map<string, number>();

export class ProviderError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

// One streamed completion. Writes text as it arrives; returns any tool calls the model made.
async function completion(
  target: Target,
  messages: ChatMessage[],
  write: (text: string) => void,
  signal: AbortSignal,
): Promise<{ text: string; toolCalls: ToolCall[]; finishReason: string | null }> {
  const { provider } = target;
  const res = await fetch(provider.url, {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${provider.key}`,
      "Content-Type": "application/json",
      ...(provider.openrouter && { "HTTP-Referer": siteConfig.url, "X-Title": siteConfig.name }),
    },
    body: JSON.stringify({
      ...(target.models.length > 1 ? { models: target.models } : { model: target.models[0] }),
      ...(provider.openrouter && { reasoning: { exclude: true } }),
      messages,
      tools,
      stream: true,
      max_tokens: 4000,
    }),
  });
  if (!res.ok || !res.body) {
    await res.body?.cancel();
    throw new ProviderError(target.id, res.status);
  }

  const calls: ToolCall[] = [];
  let text = "";
  let finishReason: string | null = null;
  let buffer = "";
  const decoder = new TextDecoder();
  const reader = res.body.getReader();

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      // Server-sent events; lines starting with ":" are keep-alive comments.
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      const chunk = JSON.parse(data);
      const error = Array.isArray(chunk) ? chunk[0]?.error : chunk.error;
      if (error) {
        throw new ProviderError(target.id, Number(error.code) || 500);
      }
      const choice = chunk.choices?.[0];
      if (!choice) continue;
      const delta = choice.delta ?? {};
      if (typeof delta.content === "string" && delta.content) {
        text += delta.content;
        write(delta.content);
      }
      for (const tc of delta.tool_calls ?? []) {
        // Some providers leave out the index; then a new id starts a new call.
        let i: number = tc.index ?? (tc.id ? calls.findIndex((c) => c?.id === tc.id) : calls.length - 1);
        if (i < 0) i = tc.id ? calls.length : 0;
        calls[i] ??= { id: "", type: "function", function: { name: "", arguments: "" } };
        if (tc.id) calls[i].id = tc.id;
        if (tc.function?.name) calls[i].function.name += tc.function.name;
        if (tc.function?.arguments) calls[i].function.arguments += tc.function.arguments;
      }
      if (choice.finish_reason) finishReason = choice.finish_reason;
    }
  }
  return { text, toolCalls: calls.filter(Boolean), finishReason };
}

// Tries each target until one answers. Moves on only if the failed one wrote nothing, so a guest
// never sees half an answer followed by a second one.
async function completionWithFallback(messages: ChatMessage[], write: (text: string) => void, signal: AbortSignal) {
  const now = Date.now();
  const all = targets();
  const ready = all.filter((t) => (coolingUntil.get(t.id) ?? 0) <= now);
  if (!ready.length && all.length) throw new ProviderError("Cooling down", 429);
  let lastError: unknown = new Error("No free model provider is configured");

  for (const target of ready) {
    let wrote = false;
    try {
      return await completion(target, messages, (text) => {
        wrote = true;
        write(text);
      }, signal);
    } catch (err) {
      if (wrote || signal.aborted) throw err;
      if (err instanceof ProviderError && err.status === 429) coolingUntil.set(target.id, Date.now() + COOLDOWN_MS);
      console.warn("Chat provider unavailable", target.id, err instanceof ProviderError ? err.status : "network");
      lastError = err;
    }
  }
  throw lastError;
}

// Runs the conversation, checking dates as the model asks, and streams the reply through write().
export async function streamFreeReply(
  system: string,
  history: { role: "user" | "assistant"; content: string }[],
  write: (text: string) => void,
): Promise<void> {
  const signal = AbortSignal.timeout(18000);
  const messages: ChatMessage[] = [{ role: "system", content: system }, ...history];
  let wrote = false;

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    let separated = !wrote;
    const { text, toolCalls, finishReason } = await completionWithFallback(messages, (delta) => {
      if (!separated) {
        write("\n\n");
        separated = true;
      }
      write(delta);
      wrote = true;
    }, signal);

    if (finishReason === "length" || finishReason === "error") throw new Error("Incomplete reply");
    if (toolCalls.length === 0) {
      if (!text.trim()) throw new Error("Empty reply");
      break;
    }
    if (round === MAX_TOOL_ROUNDS) throw new Error("Too many tool rounds");

    const ids = toolCalls.map((c, i) => c.id || `call_${round}_${i}`);
    messages.push({ role: "assistant", content: text || null, tool_calls: toolCalls.map((c, i) => ({ ...c, id: ids[i] })) });
    for (const [i, call] of toolCalls.entries()) {
      let args: unknown = null;
      try {
        args = JSON.parse(call.function.arguments || "{}");
      } catch {
        // Leave args null: the runner reports invalid input back to the model.
      }
      const result = await runCheckDatesTool(call.function.name, args);
      messages.push({ role: "tool", tool_call_id: ids[i], content: result.isError ? `Error: ${result.content}` : result.content });
    }
  }

  if (!wrote) throw new Error("Model returned no text");
}
