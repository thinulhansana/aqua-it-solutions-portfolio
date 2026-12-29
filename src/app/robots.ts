import type { MetadataRoute } from "next";
import { STUDIO_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${STUDIO_URL}/sitemap.xml`,
  };
}
