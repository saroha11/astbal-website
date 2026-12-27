import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/siteConfig";

const book = siteConfig.url + "/book";
const contact = "https://wa.me/" + siteConfig.whatsapp;
const bookingHelp = "The nightly price depends on your dates and group size. Choose both to see availability and the exact total. " + book;

function normalize(question: string) {
  return question.trim().toLowerCase().replace(/[?!.]+$/, "").replace(/\s+/g, " ");
}

// Keep common single-topic answers available without spending any model quota.
export function publishedAnswer(question: string): string | undefined {
  const q = normalize(question);
  const exact = faqs.find(f => normalize(f.q) === q);
  if (exact) return exact.a;

  if (/^(how much (is|does) (a|one) night( cost)?|what (is|are) (the |your )?(nightly )?(price|rate|tariff)s?|price|rates?|pricing)$/.test(q)) {
    return bookingHelp;
  }
  if (/^(what (can we|can i) do (there|at astbal)|what activities (are there|do you offer)|activities)$/.test(q)) {
    return "Explore the orchard, join a guided farm walk or try pottery. Riding lessons and trainer-led rides are optional extras. " + siteConfig.url + "/experiences";
  }
  if (/^(do you (have|offer) |is there |is )(wi-?fi|parking|air conditioning|ac)( available)?$/.test(q)) {
    return "The container house has WiFi and air conditioning. Parking on the farm is free.";
  }
  const matches: [RegExp, string][] = [
    [/^(can (we|i) (bring|take) (a |our |my )?(pet|dog|cat)s?|are (dogs|pets|cats) (allowed|welcome)|do you (allow|accept) (pets|dogs|cats)|is (it|astbal|the farm) pet[- ]friendly|pet[- ]friendly|pets? allowed)$/, "Are pets allowed?"],
    [/^(what (are|is) (the |your |the usual )?|when (is |can (i|we) )?|what time (is |can (i|we) )?)?check[- ]?(in|out)( and check[- ]?out)?( timings?| times?)?( at astbal)?$/, "What are the check-in and check-out times?"],
    [/^(are (meals|activities|breakfast|food|horse rides|dinner) included|is (breakfast|food|horse riding|dinner) included|do you (serve|provide|offer) (meals|food|breakfast|dinner))$/, "Are meals and activities included?"],
    [/^(can beginners (ride|ride horses)|do you (have|offer) (horse riding|riding lessons)|is horse riding (available|suitable for beginners))$/, "Can beginners go horse riding?"],
    [/^(can (i|we) (have a party|celebrate (a |my |our )?birthday)|are parties allowed)$/, "Can we celebrate a birthday or have a party?"],
    [/^(how many (people|guests|adults) can (stay|you host)|what is (the |your )?(maximum )?(capacity|group size))$/, "How many guests can stay?"],
    [/^(where (are you|is astbal|is the farm)( located)?|how far (is it|is the farm) from delhi)$/, "How far is ASTBAL from Delhi?"],
    [/^(how (can|do) (we|i) (book|pay)|what is (the |your )?cancellation policy)$/, "How do I book and pay? Can I cancel?"],
    [/^is (the (whole |entire )?(farm|property)|it) private$/, "Is the farm private?"],
  ];
  const match = matches.find(([pattern]) => pattern.test(q));
  const answer = match && faqs.find(f => f.q === match[1])?.a;
  return answer;
}

// No guesses about booking status, pricing or exceptions to farm policies.
export function guestHelp(question: string): string {
  const answer = publishedAnswer(question);
  if (answer) return answer;
  const q = normalize(question);
  if (/\b(availability|available|dates?|vacancy|price|prices|pricing|cost|rates?|tariff|how much|weekend|tonight|tomorrow)\b|\d{4}-\d{2}-\d{2}/.test(q)) {
    return bookingHelp;
  }
  if (/\bcheck[- ]?(in|out)\b/.test(q)) {
    return publishedAnswer("check-in") + " For other timings, please ask the team. " + contact;
  }
  return "I couldn’t answer that just now. Ask the farm team on WhatsApp: " + contact;
}
