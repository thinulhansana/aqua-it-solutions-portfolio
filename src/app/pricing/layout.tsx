import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing — Aqua IT Solutions | Websites from Rs. 35,000",
  description:
    "Transparent LKR pricing for bespoke Next.js websites, business platforms, e-commerce stores and 3D WebGL experiences. Packages start at Rs. 35,000.",
  path: "/pricing",
});

export default function PricingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
