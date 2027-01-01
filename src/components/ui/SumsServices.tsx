"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";
import { EASE_EXPO, MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight, Check, Plus } from "./Icons";

const SERVICES = [
  {
    step: "01",
    title: "Web Design & Next.js Engineering",
    tag: "Next.js + Design",
    desc: "Bespoke marketing sites, landing pages and portfolios — shaped around your brand and hand-coded in Next.js for instant loads, flawless motion and effortless storytelling.",
    deliverables: ["UX & UI design", "Design system", "Next.js App Router", "Framer Motion"],
    stat: "From Rs. 35,000",
  },
  {
    step: "02",
    title: "E-Commerce Storefronts",
    tag: "Commerce",
    desc: "High-converting online stores with live search, category filtering, variant pricing, WhatsApp checkout and Meta Commerce catalog feeds — built to turn browsers into buyers.",
    deliverables: ["Catalog architecture", "Live search & filters", "WhatsApp checkout", "Meta catalog feed"],
    stat: "1,731+ SKUs live",
  },
  {
    step: "03",
    title: "3D & Interactive Experiences",
    tag: "WebGL / 3D",
    desc: "Real-time Three.js showcases and product configurators that let customers orbit, inspect and customise products from every angle, directly in the browser.",
    deliverables: ["Three.js scenes", "3D configurators", "60 FPS optimisation", "Scroll choreography"],
    stat: "60 FPS target",
  },
  {
    step: "04",
    title: "SEO & Cloudflare Edge Hosting",
    tag: "Growth + Cloud",
    desc: "Structured schema, OpenGraph cards, sitemap automation, custom-domain SSL and global edge hosting on Cloudflare — with zero monthly server headaches.",
    deliverables: ["Technical SEO", "Schema & OpenGraph", "Cloudflare Pages", "Core Web Vitals"],
    stat: "Global edge CDN",
  },
];

const PROMISES = [
  "Senior design and engineering under one roof",
  "Transparent LKR pricing, scoped before we start",
  "Direct communication with the founder — no account maze",
];

export default function SumsServices() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="architecture"
      className="relative isolate w-full overflow-hidden bg-sums-dark py-24 text-sums-dark-ink sm:py-32 lg:py-40"
    >
      {/* Background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="orb -right-[12%] -top-[8%] -z-10 h-[520px] w-[520px] bg-sums-acc/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-16 -z-10 select-none whitespace-nowrap font-display text-[13vw] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(242,239,232,0.06)]"
      >
        CAPABILITIES
      </div>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* Sticky intro */}
          <div className="lg:col-span-5">
            <div className="flex flex-col items-start lg:sticky lg:top-32">
              <span className="eyebrow mb-6 block text-sums-acc">
                02 // What we do
              </span>
              <h2 className="sums-h2 text-[clamp(2.5rem,4.5vw,4.6rem)] text-sums-dark-ink">
                <MaskLine>From first pixel</MaskLine>
                <MaskLine delay={0.08}>to first sale —</MaskLine>
                <MaskLine delay={0.16} className="serif-accent text-sums-acc">
                  one system.
                </MaskLine>
              </h2>

              <Reveal delay={0.18} className="mt-7 max-w-[440px]">
                <p className="text-[15.5px] leading-[1.75] text-sums-dark-2 sm:text-base">
                  Slow templates lose customers before the page even loads. We
                  design and engineer bespoke digital products that look
                  extraordinary, load instantly and turn attention into revenue.
                </p>
              </Reveal>

              <Reveal delay={0.24} className="mt-8 flex w-full flex-col gap-3.5">
                {PROMISES.map((promise) => (
                  <span key={promise} className="flex items-start gap-3 text-sm text-sums-dark-2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sums-acc/15 text-sums-acc">
                      <Check className="h-3 w-3" />
                    </span>
                    {promise}
                  </span>
                ))}
              </Reveal>

              <Reveal delay={0.3} className="mt-10 hidden lg:block">
                <a
                  href={STUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line-dark group"
                >
                  <span>Scope your project</span>
                  <span className="btn-arrow">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            </div>
          </div>

          {/* Interactive service rows */}
          <div className="lg:col-span-7">
            <div className="border-t border-sums-dark-line">
              {SERVICES.map((service, i) => {
                const open = active === i;
                return (
                  <div
                    key={service.step}
                    onMouseEnter={() => setActive(i)}
                    className={`group relative border-b border-sums-dark-line transition-colors duration-500 ${
                      open ? "bg-white/[0.035]" : "bg-transparent"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 h-full w-[2px] origin-top bg-sums-acc transition-transform duration-500 ease-sums ${
                        open ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setActive(open ? -1 : i)}
                      aria-expanded={open}
                      aria-controls={`service-panel-${service.step}`}
                      className="flex w-full items-center gap-4 px-1 py-6 text-left sm:gap-5 sm:px-5 sm:py-7 lg:py-8"
                    >
                      <span className="w-6 shrink-0 font-mono text-[11px] text-sums-acc">
                        {service.step}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`sums-h3 block text-[clamp(1.35rem,2.15vw,1.95rem)] transition-colors duration-300 ${
                            open ? "text-white" : "text-sums-dark-ink"
                          }`}
                        >
                          {service.title}
                        </span>
                        <span className="mt-2 inline-block font-mono text-[9px] uppercase tracking-[0.16em] text-sums-dark-2 sm:hidden">
                          {service.tag}
                        </span>
                      </span>

                      <span className="hidden shrink-0 rounded-full border border-sums-dark-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-sums-dark-2 sm:inline-block">
                        {service.tag}
                      </span>

                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-sums ${
                          open
                            ? "rotate-45 border-sums-acc bg-sums-acc text-white"
                            : "border-sums-dark-line text-sums-dark-2 group-hover:border-sums-acc group-hover:text-sums-acc"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`service-panel-${service.step}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.52, ease: EASE_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="px-1 pb-7 pl-11 sm:px-5 sm:pb-8 sm:pl-[64px]">
                            <p className="max-w-[560px] text-[15px] leading-[1.75] text-sums-dark-2">
                              {service.desc}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {service.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-sums-dark-line bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-sums-dark-ink/80"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>

                            <div className="mt-6 flex items-center justify-between gap-4 border-t border-sums-dark-line pt-4">
                              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sums-dark-2">
                                Typical outcome
                              </span>
                              <span className="font-mono text-[11px] text-sums-acc">
                                {service.stat}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[300px] text-sm leading-relaxed text-sums-dark-2">
                Not sure what you need yet? We&apos;ll map the right scope in a
                quick discovery chat.
              </p>
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line inline-flex w-fit items-center gap-2 text-sm font-semibold text-sums-acc"
              >
                Book a discovery chat <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
