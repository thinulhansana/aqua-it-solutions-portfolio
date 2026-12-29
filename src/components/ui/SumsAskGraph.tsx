"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const QUERIES = [
  {
    prompt: "How much does a custom website cost in Sri Lanka?",
    answer: "Starter landing pages start at Rs. 35,000, multi-page business websites start at Rs. 75,000, and custom e-commerce or 3D web platforms start at Rs. 140,000.",
    source: "pricing / LKR tiers",
    metric: "FROM RS. 35,000",
  },
  {
    prompt: "How fast can you design and launch my site?",
    answer: "Starter websites launch in 5–7 business days. Business websites ship in 10–14 days, and custom e-commerce or 3D storefronts ship in 2–4 weeks.",
    source: "delivery / timeline",
    metric: "5–14 DAYS",
  },
  {
    prompt: "Do I pay expensive monthly hosting fees?",
    answer: "No. We deploy directly to Cloudflare Pages & Workers edge infrastructure — giving you global CDN speed, free SSL, and near-zero monthly hosting overhead.",
    source: "infra / cloudflare-pages",
    metric: "EDGE HOSTED",
  },
  {
    prompt: "Will my site rank on Google and work on mobile?",
    answer: "Every build includes mobile-first responsive layouts, semantic HTML, Google sitemap/robots, OpenGraph social cards, and 95+ Lighthouse performance.",
    source: "seo / web-vitals",
    metric: "95+ SCORE",
  },
];

export default function SumsAskGraph() {
  const [idx, setIdx] = useState(0);
  const current = QUERIES[idx];

  return (
    <section className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
            03 // STUDIO FAQ
          </span>
          <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-ink">
            Ask the studio
          </h2>
          <p className="text-base text-sums-ink-2 leading-relaxed max-w-md">
            Clear answers on pricing, delivery timelines, hosting, and SEO
            before you commission your website.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {QUERIES.map((q, i) => (
              <button
                key={q.prompt}
                type="button"
                onClick={() => setIdx(i)}
                className={`text-left px-3.5 py-2 rounded-md border text-xs font-mono transition-colors ${
                  idx === i
                    ? "bg-sums-ink text-sums-bg border-sums-ink"
                    : "bg-sums-paper text-sums-ink-2 border-sums-line hover:border-sums-ink hover:text-sums-ink"
                }`}
              >
                {q.prompt}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.prompt}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_SUMS }}
              className="rounded-xl border border-sums-line bg-sums-paper p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-sums-line">
                <span className="font-mono text-xs text-sums-ink-2">
                  DIRECT ANSWER
                </span>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-sums-acc text-white font-medium">
                  {current.metric}
                </span>
              </div>

              <p className="text-lg sm:text-xl text-sums-ink leading-relaxed">
                {current.answer}
              </p>

              <div className="pt-3 border-t border-sums-line flex items-center justify-between font-mono text-xs text-sums-ink-2">
                <span>TOPIC: {current.source}</span>
                <span className="text-sums-acc">TRANSPARENT SCOPE</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
