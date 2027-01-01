import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Selected Work — Aqua IT Solutions",
  description:
    "Explore live websites, e-commerce storefronts and 3D WebGL experiences designed and engineered by Aqua IT Solutions in Sri Lanka.",
  path: "/work",
});

export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
