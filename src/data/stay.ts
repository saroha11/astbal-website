import {
  Bed, Wifi, AirVent, Bath, UtensilsCrossed, Car, Tv, Coffee,
  PawPrint, Dog, PartyPopper, Wheat, ShieldCheck, type LucideIcon,
} from "lucide-react";
import pricing from "@/data/pricing.json";
import { siteConfig } from "@/data/siteConfig";

const { accommodation } = pricing;

// Facts about the stay, shown on the Accommodation page and given to the website's chat assistant,
// so both always say the same thing. Keep every line true.
export const facts: string[] = [
  "Entire property",
  `Up to ${accommodation.maxGuests} guests`,
  "1 bedroom",
  "1 queen bed",
  "1 bathroom",
];

export const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Complete privacy", text: "The entire property is yours. We host just one group at a time, so the farm, the fields and the quiet are all for you." },
  { icon: PawPrint, title: "Horse riding on site", text: "Riding lessons in our training arena with the latest equipment and a trainer, leisure rides through the fields, and time with the horses: photos, grooming and learning about breeds." },
  { icon: Dog, title: "Pet friendly", text: "Bring your pets along. There's open space to run, and our farm dogs love company." },
  { icon: Wheat, title: "Peace and quiet in the fields", text: "Surrounded by open farmland, far from traffic. Nights are calm and the stars are bright." },
];

export const amenities: { icon: LucideIcon; label: string }[] = [
  { icon: Bed, label: "Queen bed" },
  { icon: Bath, label: "Attached bathroom" },
  { icon: AirVent, label: "Air conditioning" },
  { icon: Wifi, label: "WiFi" },
  { icon: Tv, label: "Smart TV" },
  { icon: UtensilsCrossed, label: "Mini kitchen" },
  { icon: Coffee, label: "Coffee & tea maker" },
  { icon: Car, label: "Free parking on premises" },
  { icon: Dog, label: "Pets allowed" },
  { icon: PartyPopper, label: "Parties & celebrations allowed" },
];

export const driveTimes: { from: string; time: string }[] = [
  { from: "Delhi", time: "~1 hr" },
  { from: "Gurgaon", time: "~45 min" },
  { from: "Faridabad", time: "~50 min" },
];

export const thingsToKnow: { title: string; items: string[] }[] = [
  {
    title: "House rules",
    items: [
      `Check-in after ${siteConfig.checkIn.label}`,
      `Checkout before ${siteConfig.checkOut.label}`,
      `Up to ${accommodation.maxGuests} guests`,
      "One group at a time: the whole property is yours",
      "Pets welcome",
      "Parties & celebrations welcome",
    ],
  },
  {
    title: "Safety & property",
    items: [
      "Friendly dogs and horses live on the farm",
      "Horse riding is always with our handlers",
      "Open fields all around, so keep an eye on kids near the arena",
    ],
  },
  {
    title: "Cancellation",
    items: [
      "Free cancellation up to 48 hours before check-in",
      "No payment until we confirm your dates on WhatsApp",
      "Pay by UPI or bank transfer",
    ],
  },
];
