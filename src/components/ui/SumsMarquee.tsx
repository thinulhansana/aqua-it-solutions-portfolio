import React from "react";
import { Marquee } from "./MotionPrimitives";
import { Spark } from "./Icons";

const ITEMS = [
  { label: "Next.js Engineering", serif: false },
  { label: "motion design", serif: true },
  { label: "E-Commerce", serif: false },
  { label: "3D WebGL", serif: false },
  { label: "technical SEO", serif: true },
  { label: "Cloudflare Edge", serif: false },
];

export default function SumsMarquee() {
  return (
    <section
      aria-label="Studio capabilities"
      className="relative z-10 overflow-hidden border-y border-sums-ink/15 bg-sums-acc py-4 text-sums-ink sm:py-5"
    >
      <Marquee speed={30}>
        {ITEMS.map((item) => (
          <span key={item.label} className="flex shrink-0 items-center">
            <span
              className={`px-5 font-display text-[clamp(1.55rem,2.7vw,2.45rem)] font-medium leading-none tracking-[-0.03em] sm:px-7 ${
                item.serif ? "serif-accent text-[#fff8f0]" : "uppercase"
              }`}
            >
              {item.label}
            </span>
            <Spark className="h-4 w-4 shrink-0 text-[#fff8f0] sm:h-5 sm:w-5" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
