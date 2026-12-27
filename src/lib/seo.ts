import type { Metadata } from "next";

// Page metadata in one place: title (the layout adds " | ASTBAL"), description, canonical URL,
// and matching share-card text. Keep titles under ~50 characters and descriptions under 160.
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = { url: "/images/hero/farm-aerial.jpg", alt: "Aerial view of the ASTBAL farm in Haryana" },
): Metadata {
  const shared = { title: `${title} | ASTBAL`, description, images: [image] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, url: path, siteName: "ASTBAL", locale: "en_IN", type: "website" },
    twitter: { ...shared, card: "summary_large_image" },
  };
}
