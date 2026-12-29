"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const TRACE_ROWS = [
  {
    address: "01 / starter-site",
    scope: "Landing Page & Brand Site",
    price: "Rs. 35,000+",
    timeline: "5–7 Days",
    detail: "Custom responsive Next.js landing page with WhatsApp lead capture, mobile optimization, and Google SEO metadata.",
  },
  {
    address: "02 / business-pro",
    scope: "Multi-Page Company Website",
    price: "Rs. 75,000+",
    timeline: "10–14 Days",
    detail: "Full multi-page architecture, custom animations, CMS/data integration, contact forms, and Cloudflare edge deployment.",
  },
  {
    address: "03 / ecommerce-3d",
    scope: "Online Store & 3D Studio",
    price: "Rs. 140,000+",
    timeline: "2–4 Weeks",
    detail: "Product catalog with search & filters, WhatsApp or gateway checkout, interactive 3D previews, and admin dashboard.",
  },
  {
    address: "04 / seo-hosting",
    scope: "SEO & Cloudflare Edge Hosting",
    price: "Included",
    timeline: "Global CDN",
    detail: "Zero-downtime Cloudflare Pages hosting, SSL, OpenGraph social cards, structured schema, and Core Web Vitals tuning.",
  },
];

export default function SumsStackMap() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      id="stack-map"
      className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc block mb-3">
              01 // DELIVERABLES &amp; SCOPE
            </span>
            <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-ink">
              Your web presence, mapped
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-sums-ink-2 leading-relaxed">
            Every package has clear deliverables, turnaround times, and LKR
            pricing. Select any row below to inspect what ships.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_SUMS }}
          className="rounded-xl border border-sums-line bg-sums-paper overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-sums-line flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-sums-ink-2">
              PACKAGE ARCHITECTURE
            </span>
            <span className="font-mono text-xs text-sums-acc">
              SRI LANKA LKR
            </span>
          </div>

          <div className="divide-y divide-sums-line">
            {TRACE_ROWS.map((row, idx) => {
              const active = selected === idx;
              return (
                <button
                  key={row.address}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`w-full text-left px-6 py-5 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    active ? "bg-sums-acc/[0.06]" : "hover:bg-sums-bg/60"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="font-mono text-xs text-sums-acc font-medium min-w-[160px]">
                      {row.address}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-sums-ink">
                      {row.scope}
                    </span>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6">
                    <span className="font-mono text-sm font-semibold text-sums-ink">
                      {row.price}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-1 rounded border border-sums-line bg-sums-bg text-sums-ink-2">
                      {row.timeline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="px-6 py-5 bg-sums-bg/80 border-t border-sums-line flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-sums-acc shrink-0" />
            <p className="text-sm text-sums-ink">
              <span className="font-mono text-xs text-sums-acc mr-2">
                [{TRACE_ROWS[selected].address}]
              </span>
              {TRACE_ROWS[selected].detail}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
