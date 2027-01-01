import React from "react";
import Link from "next/link";
import { WORK_ITEMS } from "@/lib/work";
import { MaskLine, Reveal } from "./MotionPrimitives";
import { ArrowUpRight } from "./Icons";
import ProjectCard from "./ProjectCard";

const DESKTOP_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

export default function SumsWork() {
  return (
    <section
      id="work"
      className="relative isolate w-full overflow-hidden bg-sums-bg py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="orb -right-[14%] top-[6%] -z-10 h-[440px] w-[440px] bg-[#ffc7ab]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-24 -z-10 hidden select-none font-display text-[15vw] font-semibold leading-none tracking-[-0.07em] text-sums-ink/[0.03] lg:block"
      >
        SELECTED
      </div>

      <div className="shell relative">
        <div className="mb-12 grid grid-cols-1 items-end gap-8 sm:mb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="eyebrow mb-5 block text-sums-acc">
              03 // Selected work
            </span>
            <h2 className="sums-h2 text-[clamp(2.6rem,5.2vw,5.4rem)] text-sums-ink">
              <MaskLine>Work that ships.</MaskLine>
              <MaskLine delay={0.08}>
                Brands that <span className="serif-accent font-normal text-sums-acc">stick.</span>
              </MaskLine>
            </h2>
          </div>

          <Reveal delay={0.15} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[430px] text-[15.5px] leading-[1.75] text-sums-ink-2">
              Live products, storefronts and interactive experiences designed
              and engineered in-house — every one built to look sharper, load
              faster and sell harder than what came before.
            </p>
            <Link
              href="/work"
              className="link-line mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sums-ink hover:text-sums-acc"
            >
              View the full portfolio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {WORK_ITEMS.map((item, index) => (
            <div
              key={item.code}
              className={`md:col-span-6 ${DESKTOP_SPANS[index] ?? "lg:col-span-6"}`}
            >
              <ProjectCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
