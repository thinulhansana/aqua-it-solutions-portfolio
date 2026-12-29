import type { MetadataRoute } from "next";
import { STUDIO_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${STUDIO_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${STUDIO_URL}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${STUDIO_URL}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
