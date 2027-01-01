"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STUDIO_EMAIL, STUDIO_EMAIL_HREF, STUDIO_WHATSAPP_URL } from "@/lib/constants";
import { EASE_EXPO, MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight, Plus, Spark } from "./Icons";

const QUERIES = [
  {
    prompt: "How much does a custom website cost in Sri Lanka?",
    answer:
      "Starter landing pages start at Rs. 35,000, multi-page business websites start at Rs. 75,000, and custom e-commerce or 3D web platforms start at Rs. 140,000. Every quote is fixed in LKR and scoped before we begin — no surprise invoices.",
    source: "Pricing / LKR tiers",
    metric: "From Rs. 35,000",
  },
  {
    prompt: "How fast can you design and launch my site?",
    answer:
      "Starter websites launch in 5–7 business days. Business websites ship in 10–14 days, and custom e-commerce or 3D storefronts ship in 2–4 weeks. Your exact timeline is locked in before the first design round.",
    source: "Delivery / timeline",
    metric: "5–14 days",
  },
  {
    prompt: "Do I pay expensive monthly hosting fees?",
    answer:
      "No. We deploy directly to Cloudflare Pages and Workers edge infrastructure — giving you global CDN speed, free SSL and near-zero monthly hosting overhead. You only pay for your domain name.",
    source: "Infrastructure / Cloudflare",
    metric: "Edge hosted",
  },
  {
    prompt: "Will my site rank on Google and work on mobile?",
    answer:
      "Every build includes mobile-first responsive layouts, semantic HTML, Google sitemap and robots setup, OpenGraph social cards, structured schema and a 95+ Lighthouse performance target.",
    source: "SEO / Web Vitals",
    metric: "95+ score target",
  },
  {
    prompt: "What do you need from me to get started?",
    answer:
      "A short brief: your business, your goals, a few sites you admire and any content you already have. We turn that into a sitemap, clear scope and fixed LKR quote — usually within one or two conversations.",
    source: "Getting started / brief",
    metric: "3-step kickoff",
  },
];

export default function SumsFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="relative isolate w-full overflow-hidden border-t border-sums-line bg-sums-bg py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="orb -right-[10%] top-[12%] -z-10 h-[420px] w-[420px] bg-[#ffc7ab]/30"
      />

      <div className="shell relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <span className="eyebrow mb-6 block text-sums-acc">
              06 // Studio FAQ
            </span>
            <h2 className="sums-h2 text-[clamp(2.6rem,5vw,4.9rem)] text-sums-ink">
              <MaskLine>Ask the</MaskLine>
              <MaskLine delay={0.08}>
                <span className="serif-accent font-normal text-sums-acc">studio.</span>
              </MaskLine>
            </h2>
            <Reveal delay={0.12} className="mt-6 max-w-[400px]">
              <p className="text-[15.5px] leading-[1.78] text-sums-ink-2">
                Straight answers on pricing, timelines, hosting and SEO — before
                you commission your website.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-9 max-w-[430px]">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-sums-dark p-6 text-sums-dark-ink shadow-premium sm:p-7">
                <div
                  aria-hidden="true"
                  className="orb -right-10 -top-16 h-44 w-44 bg-sums-acc/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-sums-acc">
                    <Spark className="h-3 w-3" /> Prefer a human?
                  </span>
                  <h3 className="sums-h3 mt-4 text-2xl text-sums-dark-ink">
                    Talk it through with the founder.
                  </h3>
                  <p className="mt-3 max-w-[330px] text-sm leading-[1.72] text-sums-dark-2">
                    Send a rough idea on WhatsApp. You&apos;ll get a straight
                    answer on scope, timeline and price — no sales script.
                  </p>
                  <a
                    href={STUDIO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-acc mt-6 !pl-5 !pr-2"
                  >
                    <span>Message on WhatsApp</span>
                    <span className="btn-arrow">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-sums-dark-line pt-4 font-mono text-[10px] text-sums-dark-2">
                    <a href={STUDIO_EMAIL_HREF} className="link-line hover:text-sums-dark-ink">
                      {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-sums-line">
            {QUERIES.map((q, i) => {
              const isOpen = open === i;
              return (
                <div key={q.prompt} className="border-b border-sums-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-start gap-4 py-5 text-left sm:gap-6 sm:py-6"
                  >
                    <span
                      className={`w-6 shrink-0 pt-1.5 font-mono text-[10px] transition-colors duration-300 ${
                        isOpen ? "text-sums-acc" : "text-sums-ink-2"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`sums-h3 flex-1 text-[clamp(1.1rem,1.65vw,1.45rem)] transition-colors duration-300 ${
                        isOpen ? "text-sums-acc" : "text-sums-ink group-hover:text-sums-acc"
                      }`}
                    >
                      {q.prompt}
                    </span>
                    <span
                      className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-sums ${
                        isOpen
                          ? "rotate-45 border-sums-ink bg-sums-ink text-sums-paper"
                          : "border-sums-line text-sums-ink group-hover:border-sums-ink"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-10 pr-4 sm:pb-8 sm:pl-[54px] sm:pr-12">
                          <p className="max-w-[600px] text-[15px] leading-[1.8] text-sums-ink-2">
                            {q.answer}
                          </p>
                          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                            <span className="rounded-full bg-sums-acc px-3 py-1.5 font-medium text-white">
                              {q.metric}
                            </span>
                            <span className="text-sums-ink-2">Topic: {q.source}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-7 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2">
            <span>Still curious about something else?</span>
            <a
              href={STUDIO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line inline-flex items-center gap-1.5 font-semibold text-sums-ink hover:text-sums-acc"
            >
              Ask directly <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
