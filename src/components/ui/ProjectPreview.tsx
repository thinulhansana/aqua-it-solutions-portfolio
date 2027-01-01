import React from "react";
import Image from "next/image";
import type { WorkVisual } from "@/lib/work";
import { ArrowUpRight, AsteriskMark, Spark } from "./Icons";

function BrowserFrame({
  domain,
  status = "Live",
  children,
}: {
  domain: string;
  status?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[1.4rem] border border-sums-ink/10 bg-sums-paper shadow-[0_20px_50px_-34px_rgba(18,17,15,0.45)] sm:aspect-[16/10]">
      <div className="flex h-[38px] shrink-0 items-center justify-between gap-3 border-b border-sums-ink/10 bg-sums-paper px-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-sums-ink/15" />
          <span className="h-2 w-2 rounded-full bg-sums-ink/15" />
          <span className="h-2 w-2 rounded-full bg-sums-acc" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-sums-line bg-sums-bg/70 px-2.5 py-1 font-mono text-[9px] text-sums-ink-2">
          <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <span className="truncate">{domain}</span>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-sums-ink-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2fae7f]" />
          {status}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function PartsPreview() {
  return (
    <div className="absolute inset-0 bg-[#070b0d] text-white">
      <Image
        src="/aqua-pc-parts/assets/parts/hero-brandnew-showcase.jpg"
        alt=""
        fill
        sizes="(max-width: 768px) 92vw, 620px"
        className="object-cover object-center opacity-60 transition-transform duration-[1600ms] ease-sums group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b0d] via-[#070b0d]/80 to-[#070b0d]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b0d]/85 via-transparent to-[#070b0d]/50" />

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-white">
            AQUA PC PARTS
          </span>
          <span className="hidden min-w-0 flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 font-mono text-[8px] text-white/45 backdrop-blur-md sm:flex">
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            Search 1,731+ products…
          </span>
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10">
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M5 8h14l-1.2 11H6.2L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="max-w-[82%] sm:max-w-[58%]">
            <span className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-[#8fe3ff]">
              Factory-sealed · LKR pricing
            </span>
            <p className="mt-2 font-display text-[22px] font-medium leading-[0.98] tracking-[-0.035em] sm:text-[27px]">
              Power, without compromise.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sums-acc px-3 py-1.5 text-[9px] font-semibold text-white">
              Shop components <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>

          <div className="hidden w-[37%] max-w-[188px] rounded-xl border border-white/10 bg-[#0b1115]/90 p-2.5 backdrop-blur-md transition-transform duration-700 ease-sums group-hover:-translate-y-1.5 sm:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#11181d]">
              <Image
                src="/aqua-pc-parts/assets/parts/gpu-rtx-triple.webp"
                alt=""
                fill
                sizes="200px"
                className="object-contain p-1 transition-transform duration-[1200ms] ease-sums group-hover:-rotate-2 group-hover:scale-110"
              />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <div>
                <div className="text-[9.5px] font-semibold leading-tight text-white">RTX 5070 Ti</div>
                <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-white/45">
                  16GB · Triple fan
                </div>
              </div>
              <span className="shrink-0 rounded bg-[#76b900] px-1.5 py-0.5 font-mono text-[7px] font-bold text-black">
                NEW
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
              <span className="font-mono text-[8.5px] text-white">Rs. 265,000</span>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-sums-acc text-[11px] leading-none text-white">
                +
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BuilderPreview() {
  return (
    <div className="absolute inset-0 bg-[#05070c] text-white">
      <Image
        src="/aqua-pc-parts/assets/cooling-loop.jpg"
        alt=""
        fill
        sizes="(max-width: 768px) 92vw, 620px"
        className="object-cover object-center opacity-90 transition-transform duration-[1800ms] ease-sums group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05070c]/90 via-[#05070c]/20 to-[#05070c]/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/80 via-transparent to-[#05070c]/60" />

      {/* Orbit rails */}
      <div
        aria-hidden="true"
        className="absolute left-[36%] top-1/2 aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#7ad7cc]/35 animate-spin-slower"
      >
        <span className="absolute right-[8%] top-[18%] h-2 w-2 rounded-full bg-[#7ad7cc] shadow-[0_0_14px_rgba(122,215,204,0.9)]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute left-[36%] top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7ad7cc]/15"
      />

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/85">
            <AsteriskMark className="h-3 w-3 text-[#7ad7cc]" />
            Aqua 3D // Builder
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.16em] text-white/70 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7ad7cc]" /> WebGL live
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#7ad7cc]/30 bg-[#061017]/70 py-1 pl-2 pr-3 font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#a9ece4] backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7ad7cc] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7ad7cc]" />
              </span>
              Liquid cooling loop
            </span>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#0a0d13]/70 px-3 py-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-white/70 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sums-acc" /> 360° orbit · real-time lighting
            </span>
          </div>

          <div className="hidden w-[34%] max-w-[190px] shrink-0 self-stretch rounded-xl border border-white/10 bg-[#070a10]/85 p-3 backdrop-blur-md sm:flex sm:flex-col sm:justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-[7.5px] uppercase tracking-[0.16em]">
                <span className="text-white/85">Your build</span>
                <span className="text-[#7ad7cc]">03 / 07</span>
              </div>
              <div className="mt-2.5 flex flex-col gap-2">
                {[
                  ["GPU", "RTX 5070 Ti"],
                  ["CPU", "Ryzen 7 9700X"],
                  ["Cooling", "360 AIO Loop"],
                  ["Memory", "32GB RGB DDR5"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-1.5">
                    <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/40">{label}</span>
                    <span className="truncate text-[8.5px] font-medium text-white/90">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/45">Est. total</span>
                <span className="font-display text-[12px] font-medium text-white">Rs. 545,000</span>
              </div>
              <div className="mt-2 rounded-full bg-sums-acc py-1.5 text-center text-[8px] font-semibold text-white">
                Save this build
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlatformPreview() {
  return (
    <div className="absolute inset-0 bg-[#edeae3] text-sums-ink">
      <div className="flex h-full flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-display text-[9px] font-semibold tracking-[0.16em] text-sums-ink">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-sums-acc text-white">
              <Spark className="h-2 w-2" />
            </span>
            AQUA PC SOLUTIONS
          </span>
          <span className="hidden items-center gap-3 font-mono text-[7.5px] uppercase tracking-[0.12em] text-sums-ink-2 md:flex">
            <span>Custom rigs</span>
            <span>Repairs</span>
            <span>Parts</span>
          </span>
          <span className="rounded-full bg-sums-ink px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-sums-paper">
            Book a build
          </span>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-cols-12 items-center gap-3.5">
          <div className="col-span-6">
            <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-sums-acc">
              Gaming rigs · Repairs · Upgrades
            </span>
            <p className="mt-2 font-display text-[21px] font-medium leading-[0.98] tracking-[-0.035em] sm:text-[27px]">
              Custom rigs.
              <br />
              <span className="serif-accent font-normal text-sums-acc">Precision</span> repairs.
            </p>
            <p className="mt-2 hidden max-w-[200px] text-[8.5px] leading-relaxed text-sums-ink-2 sm:block">
              Hand-built gaming PCs, board-level repair and liquid cooling from Sri Lanka.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sums-ink px-3 py-1.5 text-[8.5px] font-semibold text-sums-paper">
              Explore services <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>

          <div className="relative col-span-6 aspect-[16/11] overflow-hidden rounded-xl border border-sums-ink/10">
            <Image
              src="/aqua-pc-parts/assets/hero-rig.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 45vw, 280px"
              className="object-cover transition-transform duration-[1600ms] ease-sums group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
              <span className="h-1 w-1 rounded-full bg-[#49d29b]" /> Island-wide delivery
            </span>
          </div>
        </div>

        <div className="mt-3 hidden grid-cols-3 gap-3 border-t border-sums-ink/10 pt-2.5 sm:grid">
          {[
            ["01", "Custom Rigs", "Built to order"],
            ["02", "Board Repair", "Micro-soldering"],
            ["03", "Liquid Cooling", "Hand-bent loops"],
          ].map(([num, title, sub]) => (
            <div key={num} className="flex items-baseline justify-between gap-2">
              <span>
                <span className="block text-[9px] font-semibold leading-tight">{title}</span>
                <span className="block font-mono text-[6.5px] uppercase tracking-[0.12em] text-sums-ink-2">{sub}</span>
              </span>
              <span className="font-mono text-[7px] text-sums-acc">{num}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EditorialPreview() {
  return (
    <div className="absolute inset-0 bg-[#f1ede4] text-sums-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[190px] font-semibold leading-none tracking-[-0.08em] text-sums-ink/[0.045]"
      >
        04
      </div>

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-sums-ink/15 pb-2.5 font-mono text-[7.5px] uppercase tracking-[0.18em] text-sums-ink-2">
          <span>Aqua Editorial — Issue 04</span>
          <span className="hidden sm:inline">Art direction · Motion · Type</span>
          <AsteriskMark className="h-3 w-3 text-sums-acc" />
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-3">
          <div className="col-span-7">
            <span className="serif-accent text-[13px] text-sums-acc sm:text-base">The hardware edit —</span>
            <p className="mt-1 font-display text-[30px] font-medium leading-[0.86] tracking-[-0.05em] sm:text-[40px]">
              Objects
              <br />
              of{" "}
              <span className="serif-accent font-normal tracking-[-0.02em] text-sums-acc">
                desire.
              </span>
            </p>
            <p className="mt-2.5 hidden max-w-[200px] text-[8.5px] leading-relaxed text-sums-ink-2 sm:block">
              A study in speed, light and silence. Editorial storytelling for a new class of hardware.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sums-ink/20 px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-sums-ink">
              Read the story <ArrowUpRight className="h-2.5 w-2.5" />
            </span>
          </div>

          <div className="relative col-span-5">
            <div className="relative ml-auto aspect-[4/5] w-[86%] rotate-[4deg] overflow-hidden rounded-[1.1rem] border-[3px] border-sums-paper bg-sums-ink shadow-[0_22px_40px_-20px_rgba(18,17,15,0.55)] transition-transform duration-700 ease-sums group-hover:rotate-[1deg] group-hover:scale-[1.03]">
              <Image
                src="/aqua-pc-parts/assets/rgb-ram-macro.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 30vw, 220px"
                className="object-cover transition-transform duration-[1600ms] ease-sums group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2 right-2 flex items-center justify-between font-mono text-[6.5px] uppercase tracking-[0.14em] text-white/85">
                <span>DDR5 / 6400</span>
                <span>Fig. 01</span>
              </span>
            </div>
            <span className="absolute right-2 top-1 grid h-12 w-12 -rotate-12 place-items-center rounded-full bg-sums-ink text-center font-mono text-[6.5px] uppercase leading-[1.35] tracking-[0.12em] text-sums-paper transition-transform duration-700 group-hover:rotate-0 sm:h-14 sm:w-14">
              New
              <br />
              drop
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-sums-ink/15 pt-2.5 font-mono text-[7px] uppercase tracking-[0.16em] text-sums-ink-2">
          <span>Scroll-driven storytelling</span>
          <span className="flex items-center gap-1.5 text-sums-ink">
            Explore <ArrowUpRight className="h-2.5 w-2.5 text-sums-acc" />
          </span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-sums-acc" aria-hidden="true" />
    </div>
  );
}

export default function ProjectPreview({
  visual,
  domain,
  className = "",
}: {
  visual: WorkVisual;
  domain: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <BrowserFrame domain={domain} status={visual === "editorial" ? "Case study" : "Live"}>
        {visual === "parts" && <PartsPreview />}
        {visual === "builder" && <BuilderPreview />}
        {visual === "platform" && <PlatformPreview />}
        {visual === "editorial" && <EditorialPreview />}
      </BrowserFrame>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/10"
      />
    </div>
  );
}
