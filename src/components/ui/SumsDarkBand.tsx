"use client";

import React from "react";
import { motion } from "framer-motion";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    step: "01",
    title: "Web Design & Next.js Sites",
    desc: "Custom-designed brand websites, landing pages, and portfolios built with Next.js 16 and TypeScript for instant loading and smooth Framer Motion animations.",
    tag: "NEXT.JS + DESIGN",
  },
  {
    step: "02",
    title: "E-Commerce Stores",
    desc: "High-converting online shops with live search, category filtering, variant pricing, WhatsApp order integration, and Meta Commerce catalog feeds.",
    tag: "ONLINE STORES",
  },
  {
    step: "03",
    title: "3D & Interactive Experiences",
    desc: "Custom Three.js and WebGL product showcases and interactive configurators that let your buyers inspect products from every angle in the browser.",
    tag: "3D WEBGL",
  },
  {
    step: "04",
    title: "SEO & Cloudflare Edge Hosting",
    desc: "Structured Google schema, OpenGraph cards, custom domain SSL, and global Cloudflare Pages hosting with zero monthly server headaches.",
    tag: "SEO & CLOUD",
  },
];

export default function SumsDarkBand() {
  return (
    <section
      id="architecture"
      className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-dark text-sums-dark-ink border-b border-sums-dark-line"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
            02 // WHAT WE SELL
          </span>
          <h2 className="sums-h2 text-3xl sm:text-5xl text-sums-dark-ink">
            Custom web design starts where templates stop
          </h2>
          <p className="text-base text-sums-dark-2 leading-relaxed max-w-md">
            Slow WordPress themes lose customers before the page even loads. We
            design and code bespoke websites tailored to your brand and built to
            convert.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col divide-y divide-sums-dark-line border-t border-b border-sums-dark-line">
          {SERVICES.map((cap, idx) => (
            <motion.div
              key={cap.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_SUMS }}
              className="py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-6"
            >
              <div className="flex items-start gap-5">
                <span className="font-mono text-sm text-sums-acc pt-1 shrink-0">
                  {cap.step} /
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="sums-h3 text-xl sm:text-2xl text-sums-dark-ink">
                    {cap.title}
                  </h3>
                  <p className="text-sm sm:text-base text-sums-dark-2 leading-relaxed max-w-xl">
                    {cap.desc}
                  </p>
                </div>
              </div>

              <span className="font-mono text-[11px] px-2.5 py-1 rounded border border-sums-dark-line text-sums-dark-2 shrink-0 self-start">
                {cap.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
