import HomePage from "@/components/pages/HomePage";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aqua IT Solutions — Premium Web Design, E-Commerce & 3D Studio",
  description:
    "Aqua IT Solutions is an independent Sri Lankan web studio crafting bespoke Next.js websites, e-commerce storefronts and interactive 3D WebGL experiences that make brands unmistakable.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
