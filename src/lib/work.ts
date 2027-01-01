import { PORTFOLIO_LINKS } from "@/lib/constants";

export type WorkVisual = "parts" | "builder" | "platform" | "editorial";
export type WorkCategory = "Websites" | "E-Commerce" | "3D WebGL";

export interface WorkItem {
  code: string;
  category: WorkCategory;
  title: string;
  domain: string;
  stack: string;
  shortStack: string;
  desc: string;
  metrics: string[];
  href: string;
  visual: WorkVisual;
  cta: string;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    code: "01",
    category: "E-Commerce",
    title: "Aqua PC Parts Storefront",
    domain: "aquapcparts.shop",
    stack: "Next-Gen Storefront · Search & Variant Quoting",
    shortStack: "Next.js · Edge Catalog",
    desc: "Custom-designed e-commerce catalog handling 1,731+ products with instant search, category routing, and automated WhatsApp order checkout.",
    metrics: ["1,731+ SKUs", "Instant Search", "WhatsApp Cart"],
    href: PORTFOLIO_LINKS.partsStore,
    visual: "parts",
    cta: "Visit storefront",
  },
  {
    code: "02",
    category: "3D WebGL",
    title: "3D Interactive Builder Portal",
    domain: "aquapc3dportal.pages.dev",
    stack: "Three.js WebGL · Real-Time Configurator",
    shortStack: "Three.js · WebGL",
    desc: "Browser-based 3D product configurator engineered for interactive inspection, custom animations, and instant quote generation.",
    metrics: ["60 FPS WebGL", "Three.js", "360° Orbit"],
    href: PORTFOLIO_LINKS.portal3d,
    visual: "builder",
    cta: "Launch 3D portal",
  },
  {
    code: "03",
    category: "Websites",
    title: "Aqua PC Solutions Platform",
    domain: "aquapcsolutions.pages.dev",
    stack: "Next.js 16 + Cloudflare D1 · Full-Stack",
    shortStack: "Next.js · Cloudflare D1",
    desc: "Multi-page service website with a custom design system, interactive pricing tables, client authentication, and edge-deployed APIs.",
    metrics: ["Next.js 16", "Cloudflare D1", "Edge SSR"],
    href: PORTFOLIO_LINKS.servicesLab,
    visual: "platform",
    cta: "Explore the platform",
  },
  {
    code: "04",
    category: "Websites",
    title: "Editorial Product Showcase",
    domain: "custom-architecture.lk",
    stack: "Bespoke UI System · Scroll Storytelling",
    shortStack: "Motion · Editorial UI",
    desc: "High-contrast editorial landing architecture with sticky split storytelling, word-by-word reveals, and sub-second page loads.",
    metrics: ["99 Lighthouse", "Framer Motion", "Zero Bloat"],
    href: "/pricing",
    visual: "editorial",
    cta: "See launch packages",
  },
];

export const WORK_FILTERS = ["All", "E-Commerce", "3D WebGL", "Websites"] as const;
export type WorkFilter = (typeof WORK_FILTERS)[number];
