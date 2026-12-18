import { checkDatesTool, runCheckDatesTool } from "@/lib/assistant/checkDates";
import { siteConfig } from "@/data/siteConfig";

// Free models that support tool calling. OpenRouter tries them in order, so a busy or
// rate-limited model falls through to the next. Override with OPENROUTER_MODEL (comma-separated).
const DEFAULT_MODELS = ["z-ai/glm-5.3:free", "google/gemma-4-31b-it:free", "nvidia/nemotron-3-ultra-550b-a55b:free"];

const MAX_TOOL_ROUNDS = 4;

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

function models(): string[] {
  const configured = process.env.OPENROUTER_MODEL?.split(",").map((m) => m.trim()).filter(Boolean);
  return configured?.length ? configured : DEFAULT_MODELS;
}

// One streamed completion. Writes text as it arrives; returns any tool calls the model made.
async function completion(
  messages: ChatMessage[],
  write: (text: string) => void,
): Promise<{ text: string; toolCalls: ToolCall[]; finishReason: string | null }> {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": siteConfig.url,
      "X-Title": siteConfig.name,
    },
    body: JSON.stringify({
      models: models(),
      messages,
      tools,
      stream: true,
      max_tokens: 4000,
      reasoning: { exclude: true },
    }),
  });
  if (!res.ok || !res.body) {
    throw new Error(`OpenRouter ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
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
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") continue;
      const chunk = JSON.parse(data);
      if (chunk.error) throw new Error(`OpenRouter stream error: ${chunk.error.message ?? JSON.stringify(chunk.error)}`);
      const choice = chunk.choices?.[0];
      if (!choice) continue;
      const delta = choice.delta ?? {};
      if (typeof delta.content === "string" && delta.content) {
        text += delta.content;
        write(delta.content);
      }
      for (const tc of delta.tool_calls ?? []) {
        const i = tc.index ?? 0;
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

// Runs the conversation, checking dates as the model asks, and streams the reply through write().
export async function streamOpenRouterReply(
  system: string,
  history: { role: "user" | "assistant"; content: string }[],
  write: (text: string) => void,
): Promise<void> {
  const messages: ChatMessage[] = [{ role: "system", content: system }, ...history];
  let wrote = false;

  for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
    let separated = !wrote;
    const { text, toolCalls, finishReason } = await completion(messages, (delta) => {
      if (!separated) {
        write("\n\n");
        separated = true;
      }
      write(delta);
      wrote = true;
    });

    if (toolCalls.length === 0) break;
    if (finishReason === "length") throw new Error("Tool call cut off at max_tokens");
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
