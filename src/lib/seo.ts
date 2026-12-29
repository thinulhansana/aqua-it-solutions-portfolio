import type { Metadata } from "next";
import { STUDIO_NAME, STUDIO_URL } from "@/lib/constants";

export const DEFAULT_SITE_TITLE =
  "Aqua IT Solutions — Custom Website Design, E-Commerce & 3D Web";
export const DEFAULT_SITE_DESCRIPTION =
  "We design and engineer fast Next.js websites, online stores, 3D interactive product showcases, and SEO-ready Cloudflare edge deployments in Sri Lanka.";

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${STUDIO_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: STUDIO_NAME,
      title,
      description,
      images: ["/og-image.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
