"use client";

import React, { useEffect, useRef, useState } from "react";

const WORDS =
  "Your website is not a static brochure. Design, page speed, interactive motion, and conversion flow work together as one system.".split(
    " "
  );

function RevealWord({ word, index }: { word: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(true);
            obs.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 24, 480)}ms` }}
      className={`inline-block mr-[0.28em] transition-opacity duration-500 ease-sums ${
        active ? "opacity-100" : "opacity-25"
      }`}
    >
      {word}
    </span>
  );
}

export default function SumsManifesto() {
  return (
    <section className="w-full py-24 sm:py-32 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line">
      <div className="max-w-[1440px] mx-auto">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-ink-2 block mb-6">
          Manifesto
        </span>
        <h2 className="sums-h2 text-3xl sm:text-5xl lg:text-[54px] text-sums-ink max-w-[960px]">
          {WORDS.map((w, i) => (
            <RevealWord key={`${w}-${i}`} word={w} index={i} />
          ))}
        </h2>
      </div>
    </section>
  );
}
