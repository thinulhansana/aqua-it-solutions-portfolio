"use client";

import React from "react";
import Link from "next/link";
import {
  STUDIO_EMAIL,
  STUDIO_EMAIL_HREF,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_HREF,
  STUDIO_WHATSAPP_URL,
} from "@/lib/constants";
import { EASE_PREMIUM, MagneticWrap, Marquee, MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight, Spark } from "./Icons";

const TICKER = ["Let's talk", "Let's design", "Let's build", "Let's launch"];

export default function SumsCTA({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="access"
      className="relative isolate w-full overflow-hidden bg-sums-acc text-sums-ink"
    >
      {/* Decorative architecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(23,22,20,0.55)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,22,20,0.55)_1px,transparent_1px)] [background-size:84px_84px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
      />
      <Spark
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-8 h-64 w-64 animate-spin-slower text-[#fff8f0]/20 sm:h-80 sm:w-80 lg:-right-10 lg:h-[26rem] lg:w-[26rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-sums-ink/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full border border-sums-ink/10"
      />

      <div
        className={`shell relative ${
          compact ? "pb-28 pt-20 sm:pb-32 sm:pt-24" : "pb-28 pt-24 sm:pb-32 sm:pt-28 lg:pb-36 lg:pt-32"
        }`}
      >
        <Reveal
          y={16}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-sums-ink/20 pb-5"
        >
          <span className="eyebrow text-sums-ink/75">07 // Start a project</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-sums-ink/25 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sums-ink opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sums-ink" />
            </span>
            Booking new projects for 2027
          </span>
        </Reveal>

        <h2
          className={`mt-10 font-display font-medium leading-[0.92] tracking-[-0.045em] text-sums-ink ${
            compact
              ? "text-[clamp(2.8rem,7vw,6.6rem)]"
              : "text-[clamp(3rem,7.8vw,7.9rem)]"
          }`}
        >
          <MaskLine>Have a bold idea?</MaskLine>
          <MaskLine delay={0.08}>Let&apos;s make it</MaskLine>
          <MaskLine delay={0.16}>
            <span className="serif-accent font-normal tracking-[-0.02em] text-[#fff8f0]">
              unforgettable.
            </span>
          </MaskLine>
        </h2>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="max-w-[500px] text-[16px] leading-[1.78] text-sums-ink/80 sm:text-[17px]">
              Tell us where you want your brand to go. We&apos;ll shape the
              design, scope and timeline around your goals — packages start at
              Rs. 35,000.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-sums-ink/75">
              <a href={STUDIO_EMAIL_HREF} className="link-line hover:text-sums-ink">
                {STUDIO_EMAIL}
              </a>
              <span className="hidden h-3 w-px bg-sums-ink/25 sm:block" aria-hidden="true" />
              <a href={STUDIO_PHONE_HREF} className="link-line hover:text-sums-ink">
                {STUDIO_PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <MagneticWrap strength={0.16}>
                <a
                  href={STUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-sums-ink !pl-6 !pr-2 text-sums-paper shadow-[0_24px_50px_-24px_rgba(23,22,20,0.8)] transition-colors duration-500 hover:bg-white hover:text-sums-ink sm:!pl-7"
                >
                  <span>Start on WhatsApp</span>
                  <span className="btn-arrow bg-sums-acc text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </MagneticWrap>

              <Link
                href="/pricing"
                className="btn btn-line !border-sums-ink/30 !pl-6 !pr-2 hover:!border-sums-ink hover:!bg-white/20"
              >
                <span>Compare packages</span>
                <span className="btn-arrow !border-sums-ink/20 !bg-transparent">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink/65 lg:text-right">
              No pressure · Straight answers · Fixed LKR quote
            </p>
          </Reveal>
        </div>
      </div>

      {/* Kinetic bottom ticker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden border-t border-sums-ink/20 py-3"
      >
        <Marquee speed={38} reverse>
          {TICKER.map((word) => (
            <span key={word} className="flex items-center">
              <span className="px-5 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-medium uppercase leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(23,22,20,0.34)] sm:px-7">
                {word}
              </span>
              <Spark className="h-3.5 w-3.5 text-sums-ink/50" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
