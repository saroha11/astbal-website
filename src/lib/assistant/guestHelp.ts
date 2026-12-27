import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/siteConfig";

// Use the published answers only when a provider fails before returning text.
// Never infer availability, prices or booking status from the question.
export function guestHelp(question: string): string {
  const q = question.trim().toLowerCase().replace(/[?!.]+$/, "").replace(/\s+/g, " ");
  const exact = faqs.find(f => f.q.toLowerCase().replace(/\?$/, "") === q);
  if (exact) return exact.a;

  const book = siteConfig.url + "/book";
  const contact = "https://wa.me/" + siteConfig.whatsapp;
  if (/\b(availability|available|dates?|vacancy|price|prices|pricing|cost|rates?|tariff|how much)\b/.test(q)
    || /\b(weekend|tonight|tomorrow)\b.*\bfree\b/.test(q)) {
    return "To check live availability and the price for your group, select your dates and guest count here: " + book;
  }
  if (/^(what (can we|can i) do (there|at astbal)|what activities (are there|do you offer))$/.test(q)) {
    return "Explore the orchard, join a guided farm walk or try pottery. Riding lessons and trainer-led rides are optional extras. See the activities here: " + siteConfig.url + "/experiences";
  }
  const matches: [RegExp, string][] = [
    [/^(can (we|i) (bring|take) (a |our |my )?(pet|dog|cat)s?|are (dogs|pets|cats) (allowed|welcome)|is (it|astbal|the farm) pet[- ]friendly)$/, "Are pets allowed?"],
    [/\bcheck[- ]?(in|out)\b.*\b(timings?|times?)\b|\b(times?|when|timings?)\b.*\bcheck[- ]?(in|out)\b/, "What are the check-in and check-out times?"],
    [/\bhow many (people|guests|adults) can (stay|you host)\b/, "How many guests can stay?"],
    [/^(where (are you|is astbal|is the farm)( located)?|how far (is it|is the farm) from delhi)$/, "How far is ASTBAL from Delhi?"],
    [/^(how (can|do) (we|i) (book|pay)|what is (the |your )?cancellation policy)$/, "How do I book and pay? Can I cancel?"],
    [/^is (the (whole |entire )?(farm|property)|it) private$/, "Is the farm private?"],
  ];
  const match = matches.find(([pattern]) => pattern.test(q));
  const answer = match && faqs.find(f => f.q === match[1])?.a;
  if (answer) return answer;
  return "I couldn’t answer that just now. Ask the farm team on WhatsApp: " + contact;
}
