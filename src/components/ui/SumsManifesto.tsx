"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const STATEMENT =
  "Your website is more than a brochure. It is your hardest-working salesperson — where design, speed, motion and story work as one system.";
const WORDS = STATEMENT.split(" ");
const ACCENT_WORDS = new Set(["one", "system."]);

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const accent = ACCENT_WORDS.has(word.toLowerCase());
  const start = (index / total) * 0.72;
  const end = Math.min(0.92, start + 0.13);

  const color = useTransform(
    progress,
    [start, end],
    accent
      ? ["rgba(23, 22, 20, 0.14)", "rgb(255, 74, 18)"]
      : ["rgba(23, 22, 20, 0.14)", "rgb(23, 22, 20)"]
  );
  const y = useTransform(progress, [start, end], [7, 0]);

  return (
    <motion.span
      style={{ color, y }}
      className={`mr-[0.25em] inline-block will-change-transform ${
        accent ? "serif-accent pr-[0.03em] text-[1.07em] leading-[0.85]" : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

export default function SumsManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setPercent(Math.round(Math.min(1, Math.max(0, value)) * 100));
  });

  useEffect(() => {
    return () => setPercent(0);
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative h-[230vh] w-full bg-sums-bg sm:h-[220vh]"
    >
      <div className="sticky top-[72px] flex h-[calc(100svh-72px)] w-full flex-col justify-center overflow-hidden lg:top-20 lg:h-[calc(100svh-80px)]">
        {/* Ambient atmosphere */}
        <div
          aria-hidden="true"
          className="orb -left-[10%] top-[10%] h-[460px] w-[460px] bg-[#ffb38f]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 select-none font-display text-[26vw] font-semibold leading-none tracking-[-0.08em] text-sums-ink/[0.035] lg:block"
        >
          01
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-sums-bg to-transparent"
        />

        <div className="shell relative flex h-full flex-col justify-between py-7 sm:py-10 lg:py-12">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow text-sums-acc">01 // Manifesto</span>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-sums-ink-2 sm:inline">
                Scroll to reveal
              </span>
              <div className="relative h-[3px] w-24 overflow-hidden rounded-full bg-sums-ink/10 sm:w-36">
                <motion.div
                  className="absolute inset-0 origin-left rounded-full bg-sums-acc"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
              <span className="w-8 text-right font-mono text-[10px] tabular-nums text-sums-ink-2">
                {percent}%
              </span>
            </div>
          </div>

          <div className="relative max-w-[1210px]">
            <span
              aria-hidden="true"
              className="mb-4 block font-serif text-5xl italic leading-none text-sums-acc sm:mb-5 sm:text-6xl"
            >
              “
            </span>
            <h2 className="sums-h2 text-[clamp(1.8rem,4.25vw,4.35rem)] leading-[1.16] tracking-[-0.032em] text-sums-ink">
              {WORDS.map((word, index) => (
                <ScrollWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={WORDS.length}
                  progress={scrollYProgress}
                />
              ))}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sums-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-sums-ink-2 sm:pt-5">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sums-acc" />
              The Aqua studio belief
            </span>
            <span className="hidden sm:inline">Strategy · Design · Engineering · Motion</span>
            <span>Est. Sri Lanka</span>
          </div>
        </div>
      </div>
    </section>
  );
}
