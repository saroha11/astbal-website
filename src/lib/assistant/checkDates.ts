import { z } from "zod";
import { addDays, differenceInCalendarDays, format, parseISO, isValid } from "date-fns";
import pricing from "@/data/pricing.json";
import { calculateTotalPrice } from "@/lib/bookingEngine";
import { hasBlockedNight } from "@/lib/bookingRules";
import { getSupabase } from "@/lib/supabase";
import { siteConfig } from "@/data/siteConfig";

const { accommodation } = pricing;

const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((s) => isValid(parseISO(s)), "Invalid date");

export const checkDatesInput = z
  .object({
    check_in: date,
    check_out: date,
    guests: z.number().int().min(1).max(20).optional(),
  })
  .strict();

// Same schema, in the JSON Schema form the API takes.
export const checkDatesTool = {
  name: "check_dates",
  description:
    "Check whether the farm is free for a stay and what it costs. Use for any question about specific dates or the price of a stay. Returns availability, the number of nights, the accommodation total for the group (add-ons excluded) and a booking link with the dates filled in.",
  input_schema: {
    type: "object" as const,
    properties: {
      check_in: { type: "string", description: "Check-in date, YYYY-MM-DD" },
      check_out: { type: "string", description: "Check-out date, YYYY-MM-DD (the morning the guest leaves)" },
      guests: { type: "integer", description: `Number of guests, if known (max ${accommodation.maxGuests})` },
    },
    required: ["check_in", "check_out"],
    additionalProperties: false,
  },
};

// Confirmed bookings overlapping [checkIn, checkOut). Pending requests don't block dates, as on /book.
async function overlapsConfirmedBooking(checkIn: string, checkOut: string): Promise<boolean> {
  const { data, error } = await getSupabase()
    .from("bookings")
    .select("id")
    .eq("status", "confirmed")
    .lt("check_in", checkOut)
    .gt("check_out", checkIn)
    .limit(1);
  if (error) throw new Error(`Availability lookup failed: ${error.message}`);
  return (data ?? []).length > 0;
}

export async function checkDates(input: z.infer<typeof checkDatesInput>): Promise<Record<string, unknown>> {
  const { check_in, check_out } = input;
  const guests = input.guests ?? accommodation.baseGuests;
  const nights = differenceInCalendarDays(parseISO(check_out), parseISO(check_in));
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  if (check_in < today) return { available: false, reason: "Check-in date is in the past." };
  if (nights < accommodation.minNights || nights > accommodation.maxNights) {
    return { available: false, reason: `Stays must be ${accommodation.minNights} to ${accommodation.maxNights} nights; this is ${nights}.` };
  }
  if (guests > accommodation.maxGuests) {
    return { available: false, reason: `The maximum is ${accommodation.maxGuests} guests.` };
  }

  const available = !hasBlockedNight(check_in, check_out) && !(await overlapsConfirmedBooking(check_in, check_out));
  if (!available) {
    return { available: false, reason: "Some or all of these nights are already booked." };
  }

  const quote = calculateTotalPrice(check_in, check_out, guests, []);
  return {
    available: true,
    nights,
    guests,
    guests_assumed: input.guests === undefined,
    accommodation_total_inr: quote.total,
    booking_link: `${siteConfig.url}/book?checkIn=${check_in}&checkOut=${check_out}&guests=${guests}`,
  };
}

// The chat shortcut checks the coming Saturday night, including today if it's Saturday.
export async function weekendAnswer(): Promise<string> {
  const today = parseISO(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }));
  const saturday = addDays(today, 6 - today.getDay());
  const sunday = addDays(saturday, 1);
  const stay = await checkDates({
    check_in: format(saturday, "yyyy-MM-dd"),
    check_out: format(sunday, "yyyy-MM-dd"),
  });
  const dates = format(saturday, "EEEE, d MMM") + " to " + format(sunday, "EEEE, d MMM");
  if (!stay.available) return dates + " is unavailable. Check other dates here. " + siteConfig.url + "/book";
  return dates + " is currently available. One night for " + stay.guests +
    " guests costs ₹" + Number(stay.accommodation_total_inr).toLocaleString("en-IN") +
    " before extras. Send a request for the team to confirm. " + stay.booking_link;
}

// Runs a tool call from either chat provider: validates the model's input, never throws.
export async function runCheckDatesTool(name: string, rawInput: unknown): Promise<{ content: string; isError: boolean }> {
  const input = checkDatesInput.safeParse(rawInput);
  if (name !== checkDatesTool.name || !input.success) {
    return {
      content: `Invalid input. Expected {"check_in": "YYYY-MM-DD", "check_out": "YYYY-MM-DD", "guests"?: number}.`,
      isError: true,
    };
  }
  try {
    return { content: JSON.stringify(await checkDates(input.data)), isError: false };
  } catch (err) {
    console.error("check_dates failed:", err);
    return { content: "Availability could not be checked right now. Suggest asking on WhatsApp.", isError: true };
  }
}
