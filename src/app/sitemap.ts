import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/accommodation", "/experiences", "/gallery", "/about", "/contact", "/book", "/horse-riding-near-delhi", "/weekend-getaway-near-delhi", "/pet-friendly-farm-stay-near-delhi", "/birthday-party-farm-near-delhi"].map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
