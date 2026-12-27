import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/accommodation",
  "Private Container House Stay Near Delhi",
  "See the queen bedroom and lawn at our pet-friendly farm in Haryana. One group gets the entire property, with AC, WiFi and a mini kitchen.",
  { url: "/images/property/bedroom.jpg", alt: "Queen bedroom in the ASTBAL container house" },
);

export default function AccommodationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
