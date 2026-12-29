"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { STUDIO_WHATSAPP_URL, STUDIO_EMAIL_HREF, STUDIO_EMAIL } from "@/lib/constants";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

export default function SumsCTA() {
  return (
    <section
      id="access"
      className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_SUMS }}
        className="max-w-[1440px] mx-auto rounded-2xl border border-sums-line bg-sums-paper p-8 sm:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
      >
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
            06 // COMMISSION A WEBSITE
          </span>
          <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-ink">
            Ready to launch your new site?
          </h2>
          <p className="text-base text-sums-ink-2 leading-relaxed">
            Packages start at Rs. 35,000. Message us on WhatsApp with your
            business details for a custom design proposal and timeline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={STUDIO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-sums-acc text-white px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            Order on WhatsApp →
          </a>
          <Link
            href="/pricing"
            className="rounded-md border border-sums-line bg-sums-bg px-5 py-3.5 text-sm font-medium text-sums-ink hover:border-sums-ink transition-colors"
          >
            Compare Packages
          </Link>
          <a
            href={STUDIO_EMAIL_HREF}
            className="rounded-md border border-sums-line bg-sums-bg px-5 py-3.5 font-mono text-xs text-sums-ink-2 hover:text-sums-ink transition-colors"
          >
            {STUDIO_EMAIL}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
