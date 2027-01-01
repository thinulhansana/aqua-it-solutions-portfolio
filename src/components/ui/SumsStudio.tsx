"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  STUDIO_FOUNDER,
  STUDIO_LOCATION,
  STUDIO_WHATSAPP_URL,
} from "@/lib/constants";
import { MagneticWrap, MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight, Spark } from "./Icons";

const PILLARS = [
  {
    title: "Direct founder access",
    desc: "You work with the person designing and engineering your site — from first call to launch day.",
  },
  {
    title: "Design and code under one roof",
    desc: "No disconnected hand-offs between designer, developer and account manager. One clear vision, one accountable partner.",
  },
  {
    title: "Built to be handed over",
    desc: "Clean code, documented setup and a personal walkthrough, so your team can run the site with confidence.",
  },
];

const STACK = [
  { name: "Next.js 16", tag: "Framework" },
  { name: "TypeScript", tag: "Type safety" },
  { name: "Tailwind CSS", tag: "Design system" },
  { name: "Framer Motion", tag: "Motion" },
  { name: "Three.js WebGL", tag: "3D" },
  { name: "Cloudflare Pages", tag: "Edge hosting" },
  { name: "Figma", tag: "UI / UX" },
  { name: "Technical SEO", tag: "Growth" },
];

export default function SumsStudio() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const blockY = useTransform(scrollYProgress, [0, 1], [70, -24]);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-sums-bg py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="orb -left-[12%] top-[18%] -z-10 h-[460px] w-[460px] bg-[#ffc7ab]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 -z-10 hidden select-none font-display text-[16vw] font-semibold leading-none tracking-[-0.07em] text-sums-ink/[0.03] lg:block"
      >
        STUDIO
      </div>

      <div className="shell relative">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Copy */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <span className="eyebrow mb-6 block text-sums-acc">
              05 // The studio
            </span>
            <h2 className="sums-h2 text-[clamp(2.5rem,4.8vw,5rem)] text-sums-ink">
              <MaskLine>One senior partner.</MaskLine>
              <MaskLine delay={0.08}>
                Zero{" "}
                <span className="serif-accent font-normal text-sums-acc">
                  hand-offs.
                </span>
              </MaskLine>
            </h2>

            <Reveal delay={0.14} className="mt-7 max-w-[520px]">
              <p className="text-[15.5px] leading-[1.78] text-sums-ink-2 sm:text-base">
                Led by{" "}
                <strong className="font-semibold text-sums-ink">
                  {STUDIO_FOUNDER}
                </strong>{" "}
                in {STUDIO_LOCATION}, Aqua IT Solutions pairs editorial UI design
                with production-grade Next.js and Cloudflare engineering. No
                bloated page builders, no agency layers — just thoughtful work,
                shipped properly.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col border-t border-sums-line">
              {PILLARS.map((pillar, i) => (
                <Reveal
                  key={pillar.title}
                  delay={i * 0.06}
                  y={18}
                  className="flex gap-5 border-b border-sums-line py-4 sm:py-5"
                >
                  <span className="pt-1 font-mono text-[10px] text-sums-acc">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-medium tracking-[-0.02em] text-sums-ink sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 max-w-[470px] text-sm leading-[1.7] text-sums-ink-2">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
              <div className="flex flex-col">
                <span className="serif-accent text-[30px] leading-none text-sums-ink">
                  Thinul Hansana
                </span>
                <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-sums-ink-2">
                  Founder &amp; Lead Web Architect
                </span>
              </div>
              <MagneticWrap strength={0.14}>
                <a
                  href={STUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink !pl-6 !pr-2"
                >
                  <span>Work with me directly</span>
                  <span className="btn-arrow">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </MagneticWrap>
            </Reveal>
          </div>

          {/* Portrait composition */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] pb-14 pl-2 pr-6 sm:pb-16 sm:pl-6 sm:pr-10 lg:ml-auto lg:mr-0">
              {/* Accent block */}
              <motion.div
                aria-hidden="true"
                style={{ y: blockY }}
                className="absolute right-0 top-14 h-[80%] w-[78%] rounded-[2.2rem] bg-sums-acc"
              />
              <div
                aria-hidden="true"
                className="absolute -left-2 top-6 h-24 w-24 rounded-full border border-sums-ink/10 sm:h-32 sm:w-32"
              />

              {/* Rotating chip */}
              <div className="absolute -right-1 top-2 z-20 hidden h-24 w-24 rotate-6 items-center justify-center rounded-full border border-sums-ink/10 bg-sums-paper text-center shadow-premium-sm sm:flex">
                <div className="flex flex-col items-center gap-1.5">
                  <Spark className="h-4 w-4 text-sums-acc" />
                  <span className="font-mono text-[8px] uppercase leading-[1.5] tracking-[0.16em] text-sums-ink">
                    Design
                    <br />× Code
                  </span>
                </div>
              </div>

              <motion.div
                style={{ y: portraitY }}
                className="group relative z-10 w-[88%] overflow-hidden rounded-[2rem] border border-sums-ink/10 bg-sums-paper shadow-premium"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/founder.jpg"
                    alt={`${STUDIO_FOUNDER}, founder and lead web architect at Aqua IT Solutions`}
                    fill
                    sizes="(max-width: 1024px) 80vw, 460px"
                    className="scale-[1.02] object-cover object-center grayscale contrast-[1.06] transition-all duration-[1400ms] ease-sums group-hover:scale-[1.06] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sums-dark/75 via-transparent to-sums-dark/10" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-sums-acc" />
                    {STUDIO_LOCATION} · Studio
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                      Founder / Web Architect
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-sums-acc text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating identity card */}
              <div className="absolute bottom-0 right-0 z-20 w-[236px] rounded-2xl border border-white/10 bg-sums-dark p-4 text-sums-dark-ink shadow-premium sm:right-2 sm:w-[262px]">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sums-acc font-display text-sm font-semibold text-white">
                    TH
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-medium tracking-tight">
                      {STUDIO_FOUNDER}
                    </div>
                    <div className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-sums-dark-2">
                      Designer · Developer · 3D
                    </div>
                  </div>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-sums-dark-line pt-3 font-mono text-[9px] uppercase tracking-[0.14em]">
                  <span className="flex items-center gap-1.5 text-sums-dark-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#49d29b]" />
                    Available
                  </span>
                  <span className="text-sums-acc">2027</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stack */}
        <div className="mt-20 border-t border-sums-line pt-12 sm:mt-24 sm:pt-14">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow mb-4 block text-sums-acc">
                Inside every build
              </span>
              <h3 className="sums-h3 text-2xl text-sums-ink sm:text-3xl">
                A modern stack, included as standard.
              </h3>
            </div>
            <p className="max-w-[390px] text-sm leading-[1.7] text-sums-ink-2">
              The same production tools used by world-class product teams —
              configured for speed, search visibility and effortless updates.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {STACK.map((item, i) => (
              <Reveal key={item.name} delay={(i % 4) * 0.05} y={20}>
                <div className="group flex min-h-[116px] flex-col justify-between gap-5 rounded-2xl border border-sums-line bg-sums-paper p-4 transition-all duration-500 ease-sums hover:-translate-y-1 hover:border-sums-ink hover:bg-sums-ink hover:shadow-premium-sm sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-sums-acc">
                      0{i + 1}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-sums-ink-2 transition-colors duration-300 group-hover:text-sums-dark-2">
                      {item.tag}
                    </span>
                  </div>
                  <span className="font-display text-[17px] font-medium tracking-[-0.025em] text-sums-ink transition-colors duration-300 group-hover:text-sums-dark-ink sm:text-lg">
                    {item.name}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
