"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";
import { EASE_PREMIUM, MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight, Spark } from "./Icons";

const STEPS = [
  {
    num: "01",
    title: "Discover & blueprint",
    timeline: "Day 1–2",
    desc: "We map your goals, audience and offer into a clear sitemap, wireframe and conversion strategy — before a single pixel is pushed.",
    chips: ["Strategy call", "Sitemap", "Wireframes"],
    outcome: "A clear blueprint everyone believes in",
  },
  {
    num: "02",
    title: "Design the system",
    timeline: "Day 3–5",
    desc: "Bespoke art direction, typography, motion language and responsive layouts — refined together until every screen feels unmistakably yours.",
    chips: ["Art direction", "UI design", "Motion spec"],
    outcome: "Pixel-perfect screens, ready to build",
  },
  {
    num: "03",
    title: "Engineer the build",
    timeline: "Day 6–10",
    desc: "Hand-coded Next.js front end, CMS or commerce integration, 3D scenes, forms and technical SEO wired into one fast, maintainable product.",
    chips: ["Next.js 16", "CMS / commerce", "3D & motion"],
    outcome: "A fast, production-ready website",
  },
  {
    num: "04",
    title: "Launch & accelerate",
    timeline: "Day 11–14",
    desc: "We ship to Cloudflare's global edge, connect your domain and SSL, tune Core Web Vitals and hand over a site you can confidently run.",
    chips: ["Edge deploy", "Analytics", "Speed tuning"],
    outcome: "Live worldwide, with a launch checklist",
  },
];

function StepCard({
  step,
  className = "",
}: {
  step: (typeof STEPS)[number];
  className?: string;
}) {
  return (
    <div
      className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[1.8rem] border border-white/10 bg-sums-dark p-7 text-sums-dark-ink shadow-[0_30px_70px_-40px_rgba(18,17,15,0.7)] sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="orb -right-12 -top-16 h-52 w-52 bg-sums-acc/25 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-0 select-none font-display text-[118px] font-semibold leading-none tracking-[-0.07em] text-white/[0.055] sm:text-[138px]"
      >
        {step.num}
      </span>

      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sums-acc">
          Step {step.num} / 04
        </span>
        <span className="rounded-full border border-sums-dark-line bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-sums-dark-2">
          {step.timeline}
        </span>
      </div>

      <div className="relative">
        <h3 className="sums-h3 text-[clamp(1.65rem,2.4vw,2.3rem)] text-sums-dark-ink">
          {step.title}
        </h3>
        <p className="mt-3.5 max-w-[40ch] text-[14.5px] leading-[1.72] text-sums-dark-2">
          {step.desc}
        </p>
      </div>

      <div className="relative">
        <div className="flex flex-wrap gap-2">
          {step.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-sums-dark-line bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-sums-dark-ink/80"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-sums-dark-line pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-sums-dark-2">
            You leave with
          </span>
          <span className="text-right text-xs font-medium text-sums-dark-ink">
            {step.outcome}
          </span>
        </div>
      </div>
    </div>
  );
}

function FinalCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[1.8rem] bg-sums-acc p-7 text-sums-ink shadow-[0_30px_70px_-34px_rgba(255,74,18,0.7)] sm:p-8 ${className}`}
    >
      <Spark
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 text-[#fff8f0]/25 transition-transform duration-[1600ms] ease-sums group-hover:rotate-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(#171614_1.2px,transparent_1.2px)] [background-size:14px_14px]"
      />

      <div className="relative flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sums-ink/75">
          Step 05 / Yours
        </span>
        <span className="rounded-full border border-sums-ink/25 px-3 py-1 font-mono text-[10px] text-sums-ink">
          Let&apos;s begin
        </span>
      </div>

      <div className="relative">
        <h3 className="sums-h3 text-[clamp(2rem,3.2vw,3rem)] leading-[1.02] text-sums-ink">
          Your idea is{" "}
          <span className="serif-accent font-normal text-[#fff8f0]">next.</span>
        </h3>
        <p className="mt-3.5 max-w-[36ch] text-[14.5px] leading-[1.72] text-sums-ink/80">
          Tell us where you want to go. We&apos;ll shape the scope, price and
          timeline — usually within one conversation.
        </p>
      </div>

      <div className="relative flex flex-col gap-3">
        <a
          href={STUDIO_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-sums-ink text-sums-paper shadow-[0_18px_40px_-22px_rgba(18,17,15,0.7)] hover:bg-white hover:text-sums-ink"
        >
          <span>Start your project</span>
          <span className="btn-arrow bg-sums-acc text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>
        <Link
          href="/pricing"
          className="link-line inline-flex w-fit items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink/80 hover:text-sums-ink"
        >
          Compare packages <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

export default function SumsProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!isDesktop) return;
    const next = Math.min(5, Math.max(1, Math.ceil(value * 5.2)));
    setCurrent((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    measure();
    const id = window.setTimeout(measure, 250);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(id);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isDesktop]);

  const desktopCardClass =
    "h-[clamp(372px,54vh,468px)] w-[clamp(320px,34vw,460px)] shrink-0";

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full bg-sums-paper"
      style={isDesktop ? { height: "340vh" } : undefined}
    >
      {isDesktop ? (
        <div className="sticky top-20 flex h-[calc(100svh-80px)] w-full flex-col justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-light opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="orb -left-[10%] top-[8%] h-[420px] w-[420px] bg-[#ffc7ab]/35"
          />

          <div className="shell relative">
            <div className="flex items-end justify-between gap-8">
              <div>
                <span className="eyebrow mb-4 block text-sums-acc">
                  04 // How we work
                </span>
                <h2 className="sums-h2 text-[clamp(2.2rem,3.9vw,4rem)] text-sums-ink">
                  <MaskLine>
                    From hello to{" "}
                    <span className="serif-accent font-normal text-sums-acc">live</span> —
                  </MaskLine>
                  <MaskLine delay={0.08}>without the chaos.</MaskLine>
                </h2>
              </div>

              <div className="hidden w-[300px] shrink-0 xl:block">
                <p className="text-sm leading-[1.75] text-sums-ink-2">
                  A calm, transparent four-step process. You always know what
                  happens next, what it costs and when it ships.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="font-mono text-[10px] tabular-nums text-sums-ink">
                    0{current}
                  </span>
                  <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-sums-ink/10">
                    <motion.span
                      className="absolute inset-0 origin-left rounded-full bg-sums-acc"
                      style={{ scaleX: scrollYProgress }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-sums-ink-2">05</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-10 xl:mt-12">
            <div ref={viewportRef} className="shell">
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex w-max items-stretch gap-5 xl:gap-6"
              >
                {STEPS.map((step) => (
                  <StepCard key={step.num} step={step} className={desktopCardClass} />
                ))}
                <FinalCard className={desktopCardClass} />
              </motion.div>
            </div>
          </div>

          <div className="shell relative mt-8 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2">
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-5 w-8 items-center rounded-full border border-sums-ink/20 px-1">
                <motion.span
                  className="block h-2 w-2 rounded-full bg-sums-acc"
                  animate={{ x: [0, 12, 12, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
              Scroll to move through the process
            </span>
            <span className="hidden sm:inline">0{current} — 05</span>
          </div>
        </div>
      ) : (
        <div className="shell relative py-24 sm:py-28">
          <div
            aria-hidden="true"
            className="orb -right-[10%] top-10 h-[360px] w-[360px] bg-[#ffc7ab]/35"
          />
          <div className="relative mb-10">
            <span className="eyebrow mb-4 block text-sums-acc">
              04 // How we work
            </span>
            <h2 className="sums-h2 text-[clamp(2.3rem,8vw,3.4rem)] text-sums-ink">
              <MaskLine>
                From hello to{" "}
                <span className="serif-accent font-normal text-sums-acc">live</span> —
              </MaskLine>
              <MaskLine delay={0.08}>without the chaos.</MaskLine>
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.75] text-sums-ink-2">
              A calm, transparent four-step process. You always know what
              happens next, what it costs and when it ships.
            </p>
          </div>

          <div className="relative flex flex-col gap-5">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.04}>
                <StepCard step={step} className="w-full" />
              </Reveal>
            ))}
            <Reveal delay={0.05}>
              <FinalCard className="w-full" />
            </Reveal>
          </div>
        </div>
      )}
    </section>
  );
}
