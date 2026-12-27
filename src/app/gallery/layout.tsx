import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/gallery",
  "Farm Stay Photos & Videos Near Delhi",
  "Look inside the container house and bedroom, see the lawn after dark and watch our horses and farm dogs at ASTBAL in Haryana.",
  { url: "/images/gallery/farm-dusk.jpg", alt: "The farmhouse and lawn at dusk" },
);

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
