import React from "react";
import { AnimatedCounter, Reveal } from "./MotionPrimitives";

const STATS = [
  {
    value: 1731,
    suffix: "+",
    tag: "Aqua PC Parts",
    label: "Products live inside a bespoke client storefront.",
    index: "01",
  },
  {
    value: 99,
    suffix: "+",
    tag: "Core Web Vitals",
    label: "Lighthouse performance target on every build.",
    index: "02",
  },
  {
    value: 60,
    suffix: " FPS",
    tag: "Three.js WebGL",
    label: "Real-time 3D experiences engineered for smooth motion.",
    index: "03",
  },
  {
    value: 100,
    suffix: "%",
    tag: "Zero templates",
    label: "Bespoke design and hand-written production code.",
    index: "04",
  },
];

export default function SumsStats() {
  return (
    <section aria-label="Studio metrics" className="w-full border-t border-sums-line bg-sums-bg">
      <div className="shell">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.index}
              delay={i * 0.08}
              y={22}
              className="group relative border-b border-sums-line p-6 odd:border-r odd:border-sums-line sm:p-8 lg:border-b-0 lg:border-r lg:p-10 lg:odd:border-r lg:last:border-r-0 xl:px-12"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sums-ink-2">
                  {stat.index}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-sums-ink-2 sm:text-[10px]">
                  {stat.tag}
                </span>
              </div>

              <div className="mt-8 font-display text-[clamp(2.5rem,4.3vw,4.35rem)] font-medium leading-none tracking-[-0.045em] text-sums-ink">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              <p className="mt-4 max-w-[240px] text-[13px] leading-relaxed text-sums-ink-2 sm:text-sm">
                {stat.label}
              </p>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-0 bg-sums-acc transition-[width] duration-700 ease-sums group-hover:w-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
