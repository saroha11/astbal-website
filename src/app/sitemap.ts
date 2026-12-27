import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/siteConfig";
import { galleryImages } from "@/data/gallery";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified until we have real per-page edit dates.
  const pages: Record<string, string[]> = {
    "/": ["/images/property/bedroom.jpg", "/images/property/container-entrance.jpg", "/images/gallery/chestnut-gallop.jpg", "/images/gallery/guava-fruit.jpg", "/images/experiences/pottery.jpg"],
    "/accommodation": ["/images/property/bedroom.jpg", "/images/property/container-front.jpg", "/images/property/bedroom-side.jpg"],
    "/experiences": ["/images/experiences/pottery.jpg", "/images/gallery/guava-fruit.jpg"],
    "/gallery": galleryImages.filter(photo => !photo.video).map(photo => photo.src),
    "/horse-riding-near-delhi": ["/images/gallery/rider-trot.jpg"],
    "/pet-friendly-farm-stay-near-delhi": ["/images/property/container-entrance.jpg"],
    "/about": [],
    "/contact": [],
    "/book": [],
  };
  return Object.entries(pages).map(([path, images]) => ({
    url: siteUrl + path,
    images: images.map(src => siteUrl + src),
  }));
}
