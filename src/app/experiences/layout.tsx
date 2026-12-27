import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/experiences",
  "Farm Activities Near Delhi | Pottery, Horses & Tours",
  "Plan a farm stay with a guided field walk, pottery, seasonal guava picking, horse riding and a bonfire at ASTBAL in Haryana.",
  { url: "/images/gallery/rider-trot.jpg", alt: "Riding lesson at ASTBAL" },
);

export default function ExperiencesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
