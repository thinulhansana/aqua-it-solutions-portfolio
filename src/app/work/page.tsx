"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";
import { WORK_FILTERS, WORK_ITEMS, type WorkFilter } from "@/lib/work";
import {
  AnimatedCounter,
  EASE_PREMIUM,
  MagneticWrap,
  MaskLine,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { ArrowUpRight, Spark } from "@/components/ui/Icons";
import ProjectCard from "@/components/ui/ProjectCard";
import SumsCTA from "@/components/ui/SumsCTA";

const HERO_STATS = [
  { value: 4, suffix: "", label: "Live builds in portfolio" },
  { value: 1731, suffix: "+", label: "Products in one storefront" },
  { value: 99, suffix: "+", label: "Lighthouse target score" },
];

export default function WorkPage() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const filtered =
    filter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="flex w-full flex-col">
      <section className="relative isolate overflow-hidden border-b border-sums-line bg-sums-bg pb-14 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,transparent_88%)]"
        />
        <div
          aria-hidden="true"
          className="orb -right-[10%] -top-[20%] -z-10 h-[560px] w-[560px] bg-[#ffb38f]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden select-none font-display text-[22vw] font-semibold leading-[0.72] tracking-[-0.08em] text-sums-ink/[0.03] lg:block"
        >
          WORK
        </div>

        <div className="shell relative">
          <Reveal y={14} className="flex flex-wrap items-center justify-between gap-4">
            <span className="eyebrow text-sums-acc">Portfolio // Shipped work</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2">
              Sri Lanka · Working worldwide
            </span>
          </Reveal>

          <h1 className="mt-9 font-display text-[clamp(3.1rem,8.4vw,8.6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-sums-ink">
            <MaskLine>Digital products</MaskLine>
            <MaskLine delay={0.08}>
              built to{" "}
              <span className="serif-accent font-normal tracking-[-0.02em] text-sums-acc">
                perform.
              </span>
            </MaskLine>
          </h1>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <Reveal delay={0.16} className="lg:col-span-6">
              <p className="max-w-[520px] text-[16px] leading-[1.78] text-sums-ink-2 sm:text-[17px]">
                Live production websites, e-commerce storefronts and 3D WebGL
                applications designed and engineered by Aqua IT Solutions. Every
                build is bespoke — no recycled themes, no bloated plugins.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticWrap strength={0.14}>
                  <a
                    href={STUDIO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ink !pl-6 !pr-2"
                  >
                    <span>Request something like this</span>
                    <span className="btn-arrow">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </MagneticWrap>
              </div>
            </Reveal>

            <Reveal delay={0.24} className="lg:col-span-6">
              <div className="grid grid-cols-3 divide-x divide-sums-line border-y border-sums-line">
                {HERO_STATS.map((stat, i) => (
                  <div key={stat.label} className={i === 0 ? "py-5 pr-4 sm:pr-6" : "py-5 pl-4 pr-4 sm:px-6"}>
                    <div className="font-display text-[clamp(1.8rem,3.3vw,3rem)] font-medium leading-none tracking-[-0.04em] text-sums-ink">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-3 max-w-[130px] text-[11px] leading-snug text-sums-ink-2 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative bg-sums-bg py-14 sm:py-20 lg:py-24">
        <div className="shell">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
              {WORK_FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`relative rounded-full border px-4 py-2.5 text-[12px] font-semibold tracking-[-0.005em] transition-colors duration-300 sm:px-5 ${
                      active
                        ? "border-sums-ink text-sums-paper"
                        : "border-sums-line bg-sums-paper text-sums-ink-2 hover:border-sums-ink hover:text-sums-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        className="absolute inset-0 rounded-full bg-sums-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2">
              Showing {filtered.length} of {WORK_ITEMS.length} projects
            </span>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.code}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                  className="h-full"
                >
                  <ProjectCard item={item} index={idx} delay={idx * 0.03} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal delay={0.1} className="mt-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-sums-line bg-sums-paper px-6 py-7 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sums-acc text-white">
                  <Spark className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="sums-h3 text-xl text-sums-ink sm:text-2xl">
                    Have an idea that doesn&apos;t fit a box?
                  </h2>
                  <p className="mt-1.5 max-w-[520px] text-sm leading-relaxed text-sums-ink-2">
                    Custom platforms, dashboards, 3D configurators and commerce
                    systems are our favourite kind of brief. Let&apos;s scope it
                    together.
                  </p>
                </div>
              </div>
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line group shrink-0 !pl-5 !pr-2"
              >
                <span>Start a conversation</span>
                <span className="btn-arrow">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SumsCTA compact />
    </div>
  );
}
