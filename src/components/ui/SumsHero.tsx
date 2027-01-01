"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";
import { EASE_EXPO, EASE_PREMIUM, MagneticWrap } from "./MotionPrimitives";
import { ArrowUpRight, Spark } from "./Icons";

const HEADLINE = [
  { text: "Websites that", className: "" },
  { text: "make brands", className: "" },
  { text: "unmistakable.", className: "serif-accent text-sums-acc pr-3" },
];

const TRUST_POINTS = ["From Rs. 35,000", "Launch in 5–14 days", "100% custom-built"];

export default function SumsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.22]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -26]);

  // Pointer-driven 3D tilt for the live browser stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 140, damping: 20, mass: 0.6 });
  const rotateY = useTransform(smx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smy, [-0.5, 0.5], [5, -5]);
  const floatAX = useTransform(smx, [-0.5, 0.5], [18, -18]);
  const floatAY = useTransform(smy, [-0.5, 0.5], [-12, 12]);
  const floatBX = useTransform(smx, [-0.5, 0.5], [-24, 24]);
  const floatBY = useTransform(smy, [-0.5, 0.5], [-16, 16]);

  const handleStageMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetStage = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100svh-72px)] w-full flex-col overflow-hidden bg-sums-bg lg:min-h-[calc(100svh-80px)]"
    >
      {/* Ambient background architecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="orb -right-[12%] -top-[18%] -z-10 h-[620px] w-[620px] bg-[#ffb38f]/55"
      />
      <div
        aria-hidden="true"
        className="orb -left-[16%] bottom-[-26%] -z-10 h-[520px] w-[520px] bg-[#b9cbc6]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-sums-bg to-transparent"
      />

      <div className="shell relative flex flex-1 flex-col">
        <div className="grid flex-1 grid-cols-1 items-center gap-10 pb-6 pt-10 sm:gap-12 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-4 lg:pt-12 xl:gap-10">
          {/* ------------------------------ Copy ------------------------------ */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="relative z-10 lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-sums-ink/10 bg-sums-paper/70 py-1.5 pl-2.5 pr-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink backdrop-blur-md">
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-sums-acc/10">
                  <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-[#2fae7f] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2fae7f]" />
                </span>
                Booking new projects · 2027
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sums-ink-2">
                Independent web studio — Sri Lanka
              </span>
            </motion.div>

            <h1 className="sums-h1 mt-7 text-[clamp(3.05rem,7.05vw,6.95rem)] text-sums-ink">
              {HEADLINE.map((line, i) => (
                <span
                  key={line.text}
                  className="block overflow-hidden pb-[0.09em] -mb-[0.09em]"
                >
                  <motion.span
                    initial={reduced ? { opacity: 0 } : { y: "114%" }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 1.05,
                      delay: 0.16 + i * 0.09,
                      ease: EASE_EXPO,
                    }}
                    className={`relative inline-block will-change-transform ${line.className}`}
                  >
                    {line.text}
                    {i === 2 && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 14"
                        preserveAspectRatio="none"
                        fill="none"
                        className="absolute -bottom-1 left-0 h-2.5 w-[96%] overflow-visible sm:-bottom-2 sm:h-3"
                      >
                        <motion.path
                          d="M3 9.5C64 3 162 2.5 316 7"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.45 }}
                          transition={{ duration: 1.25, delay: 0.95, ease: EASE_EXPO }}
                        />
                      </svg>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: EASE_PREMIUM }}
              className="mt-7 max-w-[540px] text-[15.5px] leading-[1.72] text-sums-ink-2 sm:text-[17px]"
            >
              Aqua IT Solutions is a Sri Lankan web studio crafting bespoke
              Next.js websites, e-commerce stores and 3D experiences — designed
              to feel unforgettable and engineered to perform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.62, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticWrap strength={0.16}>
                <a
                  href={STUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink !pl-6 !pr-2 sm:!pl-7"
                >
                  <span>Start your project</span>
                  <span className="btn-arrow">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </MagneticWrap>

              <a href="#work" className="btn btn-line group !pl-6 !pr-2">
                <span>Explore our work</span>
                <span className="btn-arrow">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.82, ease: EASE_PREMIUM }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2 sm:text-[10.5px]"
            >
              {TRUST_POINTS.map((point, i) => (
                <React.Fragment key={point}>
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-sums-acc" aria-hidden="true" />}
                  <span>{point}</span>
                </React.Fragment>
              ))}
            </motion.div>
          </motion.div>

          {/* --------------------------- Live browser stage --------------------------- */}
          <motion.div
            style={{ y: visualY }}
            initial={{ opacity: 0, y: 44, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.34, ease: EASE_EXPO }}
            className="relative lg:col-span-5"
          >
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={resetStage}
              className="relative mx-auto w-full max-w-[540px] pb-12 pl-4 pr-3 pt-11 sm:px-8 sm:pb-14 lg:max-w-none lg:px-0 lg:pl-4 xl:pl-6"
              style={{ perspective: 1400 }}
            >
              {/* Choreographed backdrop shapes */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-[8%] h-[72%] w-[76%] rounded-[2.4rem] bg-sums-acc"
              />
              <div
                aria-hidden="true"
                className="absolute right-[4%] top-[5%] h-[72%] w-[76%] rounded-[2.4rem] border border-sums-ink/10"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-10 left-0 h-24 w-24 opacity-50"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(23,22,20,0.45) 1.2px, transparent 1.2px)",
                  backgroundSize: "11px 11px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute -right-2 bottom-16 h-36 w-36 rounded-full border border-sums-ink/10"
              />

              {/* Rotating studio seal */}
              <div className="absolute left-0 top-0 z-30 h-[92px] w-[92px] rounded-full border border-sums-ink/10 bg-sums-paper shadow-premium-sm sm:left-1 sm:h-[108px] sm:w-[108px] lg:-left-3 xl:-left-6">
                <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slower" aria-hidden="true">
                  <defs>
                    <path
                      id="hero-seal-path"
                      d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <text className="fill-sums-ink font-mono text-[8.1px] uppercase">
                    <textPath href="#hero-seal-path" startOffset="0%">
                      PREMIUM WEB EXPERIENCES · DESIGN × CODE · SRI LANKA ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 m-auto grid h-9 w-9 place-items-center rounded-full bg-sums-acc text-white">
                  <Spark className="h-4 w-4" />
                </span>
              </div>

              {/* 3D tilted browser */}
              <motion.div
                style={{
                  rotateX: reduced ? 0 : rotateX,
                  rotateY: reduced ? 0 : rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative z-10 mx-auto w-[94%] pt-9 sm:w-[92%] sm:pt-10"
              >
                <div className="relative overflow-hidden rounded-[1.7rem] border border-sums-ink/10 bg-sums-paper p-2 shadow-[0_55px_110px_-42px_rgba(23,22,20,0.6)]">
                  {/* Browser chrome */}
                  <div className="flex items-center justify-between gap-3 px-2.5 py-2.5 sm:px-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-sums-ink/15" />
                      <span className="h-2 w-2 rounded-full bg-sums-ink/15" />
                      <span className="h-2 w-2 rounded-full bg-sums-acc" />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-sums-line bg-sums-bg/70 px-3 py-1 font-mono text-[9px] text-sums-ink-2">
                      <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                      aquapcparts.shop
                    </div>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-sums-ink-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2fae7f]" /> Live
                    </span>
                  </div>

                  {/* Live storefront preview */}
                  <div className="relative h-[292px] overflow-hidden rounded-[1.2rem] bg-[#080a0d] text-white sm:h-[330px] lg:h-[286px] xl:h-[326px]">
                    <Image
                      src="/aqua-pc-parts/assets/parts/hero-brandnew-showcase.jpg"
                      alt="Aqua PC Parts storefront preview featuring premium monitors, laptops and PC hardware"
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 540px"
                      className="object-cover object-center opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090c] via-[#07090c]/30 to-[#07090c]/55" />

                    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 sm:px-5">
                      <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-white">
                        AQUA PC PARTS
                      </span>
                      <span className="hidden items-center gap-4 text-[9px] text-white/65 sm:flex">
                        <span>Graphics</span>
                        <span>Processors</span>
                        <span>Custom Rigs</span>
                      </span>
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/10">
                        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M5 8h14l-1.2 11H6.2L5 8Z" />
                          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                        </svg>
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <div className="max-w-[250px]">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sums-acc/50 bg-sums-acc/15 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-[#ffb59a]">
                          <span className="h-1 w-1 rounded-full bg-sums-acc" /> New season drop
                        </span>
                        <p className="mt-3 font-display text-[26px] font-medium leading-[0.98] tracking-[-0.035em] sm:text-[30px]">
                          Power, without compromise.
                        </p>
                        <p className="mt-2 max-w-[210px] text-[10.5px] leading-relaxed text-white/62">
                          Factory-sealed hardware, tested upgrades and custom rigs delivered island-wide.
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[10px] font-semibold text-sums-ink">
                          Shop the collection
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>

                      <div className="hidden shrink-0 rounded-xl border border-white/12 bg-white/[0.07] px-3 py-2.5 backdrop-blur-md sm:block">
                        <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-white/50">
                          Starting at
                        </span>
                        <span className="mt-1 block font-display text-sm font-medium leading-none">
                          Rs. 8,900
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating performance card */}
                <motion.div
                  aria-hidden="true"
                  style={reduced ? undefined : { x: floatAX, y: floatAY }}
                  className="absolute -bottom-9 left-0 z-20 w-[168px] rounded-2xl border border-sums-ink/10 bg-sums-paper p-3.5 shadow-premium sm:-left-5 sm:w-[184px] sm:p-4 lg:-left-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-sums-ink-2">
                      Live performance
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2fae7f]" />
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <div className="flex items-baseline gap-0.5">
                      <span className="font-display text-[32px] font-medium leading-none tracking-[-0.04em] text-sums-ink">
                        99
                      </span>
                      <span className="font-mono text-[10px] text-sums-ink-2">/100</span>
                    </div>
                    <div className="flex h-7 items-end gap-[3px]">
                      {[0.55, 0.8, 0.62, 1, 0.78, 0.9].map((h, i) => (
                        <span
                          key={i}
                          className="w-[3px] origin-bottom rounded-full bg-sums-acc"
                          style={{
                            height: `${h * 100}%`,
                            animation: `eq-bar ${1.3 + i * 0.14}s ease-in-out ${i * 0.08}s infinite`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="mt-2.5 block font-mono text-[8px] uppercase tracking-[0.14em] text-sums-ink-2">
                    Lighthouse · Core Web Vitals
                  </span>
                </motion.div>

                {/* Floating 3D engine card */}
                <motion.div
                  aria-hidden="true"
                  style={reduced ? undefined : { x: floatBX, y: floatBY }}
                  className="absolute -right-1 bottom-[76px] z-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-sums-dark px-3.5 py-3 text-sums-dark-ink shadow-premium sm:flex sm:-right-3 lg:right-[-18px]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-sums-acc">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                      <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
                      <path d="M4.4 7.6 12 12l7.6-4.4M12 12v9" opacity="0.55" />
                    </svg>
                  </span>
                  <span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-sums-dark-2">
                      Real-time WebGL
                    </span>
                    <span className="mt-0.5 block font-display text-[19px] font-medium leading-none">
                      60 <span className="font-mono text-[9px] font-normal text-sums-dark-2">FPS</span>
                    </span>
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom telemetry bar */}
        <div className="relative z-10 flex items-center justify-between gap-6 border-t border-sums-line py-4 sm:py-4.5">
          <a
            href="#manifesto"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-sums-ink-2 transition-colors hover:text-sums-ink"
          >
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-sums-ink/25 pt-1.5">
              <span className="block h-2 w-1 rounded-full bg-sums-acc animate-scroll-line" />
            </span>
            <span>Scroll to explore</span>
          </a>
          <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2 md:flex">
            <span className="inline-flex items-center gap-2">
              <Spark className="h-3 w-3 text-sums-acc" /> Design × Engineering
            </span>
            <span className="h-3 w-px bg-sums-line" aria-hidden="true" />
            <span>Colombo · Sri Lanka</span>
            <span className="h-3 w-px bg-sums-line" aria-hidden="true" />
            <span>GMT +5:30</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2 md:hidden">
            Est. Sri Lanka
          </span>
        </div>
      </div>
    </section>
  );
}
