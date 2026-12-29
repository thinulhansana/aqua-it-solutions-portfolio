"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PORTFOLIO_LINKS, STUDIO_WHATSAPP_URL } from "@/lib/constants";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const WORK_ITEMS = [
  {
    code: "01",
    category: "E-Commerce",
    title: "Aqua PC Parts Storefront",
    domain: "aquapcparts.shop",
    stack: "Static Edge · Custom Search · 1,731+ SKUs",
    desc: "Fast, searchable catalog storefront with category filtering, transparent LKR pricing, and one-click WhatsApp quoting.",
    metrics: ["1,731+ SKUs", "Instant Search", "WhatsApp Cart"],
    href: PORTFOLIO_LINKS.partsStore,
  },
  {
    code: "02",
    category: "3D WebGL",
    title: "3D Interactive Builder Portal",
    domain: "aquapc3dportal.pages.dev",
    stack: "Three.js · WebGL · Real-Time Lighting",
    desc: "Browser-based 3D configurator letting visitors rotate, inspect, and customize product assemblies in real time.",
    metrics: ["60 FPS WebGL", "Three.js", "360° Orbit"],
    href: PORTFOLIO_LINKS.portal3d,
  },
  {
    code: "03",
    category: "Websites",
    title: "Aqua PC Solutions Platform",
    domain: "aquapcsolutions.pages.dev",
    stack: "Next.js 16 · Cloudflare D1 · NextAuth v5",
    desc: "Full-stack multi-page service website with custom design tokens, interactive pricing, and edge-deployed APIs.",
    metrics: ["Next.js 16", "Cloudflare D1", "Edge SSR"],
    href: PORTFOLIO_LINKS.servicesLab,
  },
  {
    code: "04",
    category: "Websites",
    title: "Editorial Product Launch",
    domain: "custom-architecture.lk",
    stack: "Next.js · Framer Motion · Scroll Reveals",
    desc: "High-contrast architectural web experience engineered for maximum brand authority and sub-second First Contentful Paint.",
    metrics: ["99 Lighthouse", "Framer Motion", "Zero Bloat"],
    href: "/pricing",
  },
];

const FILTERS = ["All", "Websites", "E-Commerce", "3D WebGL"] as const;

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const filtered =
    filter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((w) => w.category === filter);

  return (
    <div className="flex flex-col w-full">
      <section className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
                PORTFOLIO // SHIPPED WEBSITES
              </span>
              <h1 className="sums-h1 text-4xl sm:text-6xl text-sums-ink">
                Selected web work
              </h1>
              <p className="text-base sm:text-lg text-sums-ink-2 leading-relaxed">
                Live production websites, e-commerce storefronts, and 3D WebGL
                applications designed and deployed by Aqua IT Solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-2 rounded-md border font-mono text-xs transition-colors ${
                    filter === f
                      ? "bg-sums-ink text-sums-bg border-sums-ink"
                      : "bg-sums-paper text-sums-ink-2 border-sums-line hover:border-sums-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item, idx) => {
              const isExternal = item.href.startsWith("http");
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_SUMS }}
                  className="group rounded-xl border border-sums-line bg-sums-paper p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-sums-ink"
                >
                  <div className="rounded-lg border border-sums-line bg-sums-bg p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-sums-line pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-sums-ink-3" />
                        <span className="w-2 h-2 rounded-full bg-sums-ink-3" />
                        <span className="w-2 h-2 rounded-full bg-sums-acc" />
                      </div>
                      <span className="font-mono text-[11px] text-sums-ink-2">
                        {item.domain}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.metrics.map((m) => (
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
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-sums-acc font-medium">
                        {item.code} / {item.category.toUpperCase()}
                      </span>
                      <span className="text-sums-ink-2">{item.stack}</span>
                    </div>
                    {isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sums-h3 text-2xl text-sums-ink group-hover:text-sums-acc transition-colors"
                      >
                        {item.title} →
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="sums-h3 text-2xl text-sums-ink group-hover:text-sums-acc transition-colors"
                      >
                        {item.title} →
                      </Link>
                    )}
                    <p className="text-sm sm:text-base text-sums-ink-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="rounded-xl border border-sums-line bg-sums-paper p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="sums-h3 text-2xl text-sums-ink">
                Want a site like this for your business?
              </h2>
              <p className="text-sm text-sums-ink-2 pt-1">
                Packages start at Rs. 35,000 with Cloudflare Edge hosting included.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-sums-acc text-white px-5 py-2.5 text-sm font-medium hover:opacity-90"
              >
                Request Quote →
              </a>
              <Link
                href="/pricing"
                className="rounded-md border border-sums-line bg-sums-bg px-5 py-2.5 text-sm font-medium text-sums-ink hover:border-sums-ink"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
