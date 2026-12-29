"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const STUDIO_PIPELINE = [
  { id: "01", name: "UI / UX Architecture", metric: "Custom Figma", status: "NO TEMPLATES" },
  { id: "02", name: "Next.js 16 + TypeScript", metric: "99+ Lighthouse", status: "APP ROUTER" },
  { id: "03", name: "3D & Motion Systems", metric: "60 FPS WebGL", status: "INTERACTIVE" },
  { id: "04", name: "Cloudflare Edge + SEO", metric: "Global CDN", status: "ZERO DOWNTIME" },
];

export default function SumsHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const graphY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative w-full bg-sums-bg border-b border-sums-line overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ y: copyY }}
            transition={{ duration: 0.65, ease: EASE_SUMS }}
            className="lg:col-span-6 flex flex-col items-start gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-ink-2">
              AQUA IT SOLUTIONS · WEBSITE DESIGN &amp; WEB ENGINEERING STUDIO
            </span>

            <h1 className="sums-h1 text-5xl sm:text-6xl lg:text-[72px] text-sums-ink">
              Make your brand unmistakable online
            </h1>

            <p className="text-base sm:text-lg text-sums-ink-2 max-w-[540px] leading-relaxed">
              We design and build high-converting Next.js websites, custom
              e-commerce stores, and interactive 3D web experiences — deployed on
              Cloudflare Edge with transparent Sri Lankan LKR pricing.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-sums-acc text-white px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <span>Order your website</span>
                <span>→</span>
              </a>

              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-md border border-sums-line bg-sums-paper px-5 py-3 text-sm font-medium text-sums-ink hover:border-sums-ink transition-colors"
              >
                <span>View LKR Packages</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Delivery Graph & Browser Blueprint Visual (No Hardware Photos) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ y: graphY }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_SUMS }}
            className="lg:col-span-6"
          >
            <div className="rounded-xl border border-sums-line bg-sums-paper p-5 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-sums-line">
                <span className="font-mono text-xs text-sums-ink-2 uppercase tracking-wider">
                  STUDIO PIPELINE // DESIGN TO LAUNCH
                </span>
                <span className="font-mono text-xs text-sums-acc font-medium">
                  STARTS RS. 35,000
                </span>
              </div>

              {/* Clean Architectural Browser Blueprint Preview */}
              <div className="my-5 rounded-lg border border-sums-line bg-sums-dark text-sums-dark-ink overflow-hidden">
                <div className="px-4 py-2.5 border-b border-sums-dark-line flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sums-acc" />
                  </div>
                  <span className="font-mono text-[11px] text-sums-dark-2">
                    https://your-brand.lk
                  </span>
                  <Link
                    href="/work"
                    className="font-mono text-[10px] text-sums-acc hover:underline"
                  >
                    LIVE WORK →
                  </Link>
                </div>

                <div className="p-5 grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 flex flex-col gap-2.5">
                    <span className="font-mono text-[10px] text-sums-acc uppercase tracking-wider">
                      CUSTOM NEXT.JS ARCHITECTURE
                    </span>
                    <div className="text-lg sm:text-xl font-display font-medium leading-tight">
                      Editorial layout, instant edge load, built to convert.
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="px-2.5 py-1 rounded bg-sums-acc text-white font-mono text-[10px]">
                        99 LIGHTHOUSE
                      </span>
                      <span className="px-2.5 py-1 rounded border border-sums-dark-line font-mono text-[10px] text-sums-dark-2">
                        &lt; 0.8s LCP
                      </span>
                    </div>
                  </div>

                  {/* Mini Propagation Diagram */}
                  <div className="col-span-5 rounded border border-sums-dark-line bg-black/25 p-3 flex flex-col gap-2 font-mono text-[10px]">
                    <div className="flex items-center justify-between text-sums-dark-2">
                      <span>FIGMA</span>
                      <span className="text-sums-acc">→</span>
                      <span>NEXT 16</span>
                    </div>
                    <div className="h-px bg-sums-dark-line" />
                    <div className="flex items-center justify-between text-sums-dark-2">
                      <span>SEO</span>
                      <span className="text-sums-acc">→</span>
                      <span>EDGE CDN</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STUDIO_PIPELINE.map((node) => (
                  <div
                    key={node.id}
                    className="rounded-lg border border-sums-line bg-sums-bg/70 p-3.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-sums-acc block">
                        STAGE {node.id}
                      </span>
                      <span className="text-sm font-medium text-sums-ink">
                        {node.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-sums-ink block">
                        {node.metric}
                      </span>
                      <span className="font-mono text-[10px] text-sums-ink-2">
                        {node.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
