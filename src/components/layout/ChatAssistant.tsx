"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";

type Message = { role: "user" | "assistant"; content: string };

const whatsappLink = `https://wa.me/${siteConfig.whatsapp}`;
const GREETING = "Hi! I'm the ASTBAL assistant. Ask me about the stay, prices, activities or whether your dates are free.";
const SUGGESTIONS = ["Is this weekend free?", "How much is a night?", "Can we bring our dog?", "What can we do there?"];
const ERRORS: Record<number, string> = {
  429: "You've sent a lot of messages. Please try again in a few minutes, or message us on WhatsApp: " + whatsappLink,
};
const FALLBACK = `Sorry, I can't answer right now. Please message us on WhatsApp: ${whatsappLink}`;

// Turn plain-text URLs into links. Links to this site open in the same tab, on whatever domain it's served from.
// Replies are meant to be plain text, but some models add Markdown anyway; show it as plain text.
function plain(text: string): string {
  return text
    .replace(/\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, "$2")
    .replace(/\*\*|__/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ");
}

function Linkified({ text }: { text: string }) {
  const parts = plain(text).split(/(https?:\/\/[^\s)]+[^\s).,!?])/g);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const internal = part.match(/^https?:\/\/(?:www\.)?astbal\.in(\/[^\s]*)?$/);
        if (internal) {
          return (
            <a key={i} href={internal[1] || "/"} className={`underline font-medium text-green-700 ${internal[1]?.startsWith("/book") ? "" : "break-all"}`}>
              {internal[1]?.startsWith("/book") ? "Open the booking page" : part}
            </a>
          );
        }
        return (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={`underline font-medium text-green-700 ${part.includes("wa.me") ? "" : "break-all"}`}>
            {part.includes("wa.me") ? "WhatsApp us" : part}
          </a>
        );
      })}
    </>
  );
}

export default function ChatAssistant({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openChat = () => {
    setOpen(true);
    trackEvent("chat_open");
  };

  async function send(text: string) {
    const content = text.trim().slice(0, 1000);
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    trackEvent("chat_message_sent", { turn: history.filter((m) => m.role === "user").length });

    const setReply = (reply: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content: reply }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12) }),
      });
      if (!res.ok || !res.body) {
        setReply(ERRORS[res.status] ?? FALLBACK);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setReply(reply);
      }
      if (!reply.trim()) setReply(FALLBACK);
    } catch {
      setReply(FALLBACK);
    } finally {
      setBusy(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={openChat}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Ask the ASTBAL assistant"
            // Phones: above the sticky booking bar. Desktop: above the WhatsApp button.
            className={compact ? "fixed z-40 right-3 bottom-3 sm:right-5 sm:bottom-5 grid place-items-center size-11 rounded-full bg-[#244735] text-white shadow-md hover:bg-[#365d48]" : "fixed z-50 right-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:right-5 lg:bottom-24 flex items-center gap-2 rounded-full bg-stone-900 text-white pl-3.5 pr-4 h-12 shadow-lg hover:bg-stone-800 transition-colors"}
          >
            <Bot className="w-5 h-5" />
            {!compact && <span className="text-sm font-semibold">Ask us</span>}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="ASTBAL assistant"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[60] inset-x-0 bottom-0 h-[85dvh] rounded-t-2xl lg:inset-x-auto lg:right-5 lg:bottom-5 lg:w-[380px] lg:h-[580px] lg:max-h-[calc(100dvh-2.5rem)] lg:rounded-2xl bg-white shadow-2xl border border-stone-200 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-green-700 text-white">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <div>
                  <p className="font-semibold leading-tight">ASTBAL assistant</p>
                  <p className="text-xs text-green-100">Automated replies · the team confirms bookings</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="p-1.5 rounded-full hover:bg-green-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-stone-50" aria-live="polite">
              <Bubble role="assistant" content={GREETING} />
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="text-sm rounded-full border border-green-600 text-green-700 px-3 py-1.5 hover:bg-green-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, i) => (
                <Bubble key={i} role={m.role} content={m.content} />
              ))}
            </div>

            <form onSubmit={onSubmit} className="border-t border-stone-200 p-3 flex gap-2 [padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))] lg:[padding-bottom:0.75rem]">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="Type your question…"
                aria-label="Your question"
                className="flex-1 rounded-xl border border-stone-300 px-3 py-2.5 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="shrink-0 w-11 h-11 rounded-xl bg-green-600 text-white flex items-center justify-center hover:bg-green-700 disabled:opacity-40"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ role, content }: Message) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          mine ? "bg-green-600 text-white rounded-br-md" : "bg-white text-stone-800 border border-stone-200 rounded-bl-md"
        }`}
      >
        {content ? (
          <Linkified text={content} />
        ) : (
          <span className="inline-flex gap-1" aria-label="Typing">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce" />
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:300ms]" />
          </span>
        )}
      </div>
    </div>
  );
}
