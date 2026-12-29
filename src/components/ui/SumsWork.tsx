"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  STUDIO_FOUNDER,
  STUDIO_LOCATION,
  PORTFOLIO_LINKS,
} from "@/lib/constants";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const FEATURED_WEBSITES = [
  {
    code: "01 / E-COMMERCE DESIGN",
    title: "Aqua PC Parts Storefront",
    role: "Next-Gen Storefront · Search & Variant Quoting",
    desc: "Custom-designed e-commerce catalog handling 1,731+ products with instant search, category routing, and automated WhatsApp order checkout.",
    href: PORTFOLIO_LINKS.partsStore,
    domain: "aquapcparts.shop",
    metrics: ["1,731+ SKUs", "Instant Search", "WhatsApp Cart"],
  },
  {
    code: "02 / 3D WEB EXPERIENCE",
    title: "3D Interactive Builder Portal",
    role: "Three.js WebGL · Real-Time Configurator",
    desc: "Browser-based 3D product configurator engineered for interactive inspection, custom animations, and instant quote generation.",
    href: PORTFOLIO_LINKS.portal3d,
    domain: "aquapc3dportal.pages.dev",
    metrics: ["60 FPS WebGL", "Three.js", "360° Orbit"],
  },
  {
    code: "03 / BRAND & SERVICE SITE",
    title: "Aqua PC Solutions Platform",
    role: "Next.js 16 + Cloudflare D1 · Full-Stack",
    desc: "Multi-page service website with custom design system, interactive pricing tables, client authentication, and edge-deployed APIs.",
    href: PORTFOLIO_LINKS.servicesLab,
    domain: "aquapcsolutions.pages.dev",
    metrics: ["Next.js 16", "Cloudflare D1", "Edge SSR"],
  },
  {
    code: "04 / EDITORIAL LANDING",
    title: "Architectural Product Showcase",
    role: "Bespoke UI System · Scroll Animations",
    desc: "High-contrast editorial landing page architecture with sticky split storytelling, word-by-word reveals, and sub-second page loads.",
    href: "/work",
    domain: "custom-architecture.lk",
    metrics: ["99 Lighthouse", "Framer Motion", "Zero Bloat"],
  },
];

const STACK_LOGOS = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js WebGL",
  "Cloudflare Pages",
  "Figma Systems",
  "Technical SEO",
];

export default function SumsWork() {
  return (
    <>
      {/* Selected Websites — Architectural UI Wireframe Cards (No mismatched hardware photos) */}
      <section
        id="work"
        className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line"
      >
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc block mb-3">
                04 // SELECTED WEBSITES
              </span>
              <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-ink">
                Designed and shipped in production
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono text-xs uppercase tracking-wider text-sums-ink hover:text-sums-acc transition-colors"
            >
              VIEW ALL WORK →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_WEBSITES.map((proj, idx) => {
              const isExternal = proj.href.startsWith("http");
              return (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_SUMS }}
                  className="group rounded-xl border border-sums-line bg-sums-paper p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-sums-ink"
                >
                  {/* Miniature Browser Architecture Frame */}
                  <div className="rounded-lg border border-sums-line bg-sums-bg p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-sums-line pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-sums-ink-3" />
                        <span className="w-2 h-2 rounded-full bg-sums-ink-3" />
                        <span className="w-2 h-2 rounded-full bg-sums-acc" />
                      </div>
                      <span className="font-mono text-[11px] text-sums-ink-2">
                        {proj.domain}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {proj.metrics.map((m) => (
                        <span
                          key={m}
                          className="font-mono text-[11px] px-2.5 py-1 rounded border border-sums-line bg-sums-paper text-sums-ink"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-sums-acc font-medium">
                        {proj.code}
                      </span>
                      <span className="font-mono text-xs text-sums-ink-2">
                        {proj.role}
                      </span>
                    </div>
                    {isExternal ? (
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sums-h3 text-2xl text-sums-ink group-hover:text-sums-acc transition-colors"
                      >
                        {proj.title} →
                      </a>
                    ) : (
                      <Link
                        href={proj.href}
                        className="sums-h3 text-2xl text-sums-ink group-hover:text-sums-acc transition-colors"
                      >
                        {proj.title} →
                      </Link>
                    )}
                    <p className="text-sm sm:text-base text-sums-ink-2 leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Lead & Stack */}
      <section
        id="team"
        className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line"
      >
        <div className="max-w-[1440px] mx-auto flex flex-col gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
                05 // DESIGN STUDIO
              </span>
              <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-ink">
                Every pixel has a purpose. So does the engineer.
              </h2>
              <p className="text-base text-sums-ink-2 leading-relaxed max-w-xl pt-2">
                Led by{" "}
                <strong className="text-sums-ink font-semibold">
                  {STUDIO_FOUNDER}
                </strong>{" "}
                in {STUDIO_LOCATION}, Aqua IT Solutions pairs bespoke UI design
                with production-grade Next.js and Cloudflare engineering — no
                bloated page builders or hand-off delays.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-sums-line bg-sums-paper p-6 flex items-center gap-6">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-sums-line shrink-0">
                  <Image
                    src="/images/founder.jpg"
                    alt={STUDIO_FOUNDER}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-sums-acc">
                    FOUNDER &amp; LEAD WEB ARCHITECT
                  </span>
                  <h3 className="sums-h3 text-xl sm:text-2xl text-sums-ink">
                    {STUDIO_FOUNDER}
                  </h3>
                  <p className="text-sm text-sums-ink-2">
                    UI/UX Designer, Full-Stack Next.js Developer &amp; 3D WebGL
                    Engineer · {STUDIO_LOCATION}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-sums-line flex flex-col gap-6">
            <h3 className="sums-h3 text-2xl sm:text-3xl text-sums-ink">
              Modern web stack included with every build.
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {STACK_LOGOS.map((tech) => (
                <div
                  key={tech}
                  className="rounded-lg border border-sums-line bg-sums-paper px-3 py-3 text-center font-mono text-xs text-sums-ink"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
