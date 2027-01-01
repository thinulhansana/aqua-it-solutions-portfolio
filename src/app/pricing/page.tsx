"use client";

import React from "react";
import Link from "next/link";
import { buildStudioWhatsAppUrl, STUDIO_WHATSAPP_URL } from "@/lib/constants";
import {
  MagneticWrap,
  MaskLine,
  Reveal,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import {
  ArrowUpRight,
  AsteriskMark,
  Check,
  Spark,
} from "@/components/ui/Icons";
import SumsCTA from "@/components/ui/SumsCTA";

const PACKAGES = [
  {
    code: "Package 01",
    name: "Starter Site",
    price: "35,000",
    timeline: "5–7 days",
    fit: "Launch & landing pages",
    featured: false,
    desc: "A sharp, high-converting single-page or landing site built with Next.js for startups, creators and local businesses.",
    features: [
      "Custom mobile-first UI design",
      "WhatsApp & email lead capture",
      "Google SEO & OpenGraph setup",
      "Cloudflare Pages edge deployment",
      "Free SSL & domain connection",
    ],
  },
  {
    code: "Package 02",
    name: "Business Pro",
    price: "75,000",
    timeline: "10–14 days",
    fit: "Growing companies",
    featured: true,
    desc: "A multi-page company website with bespoke editorial design, scroll-linked motion and CMS or data integration.",
    features: [
      "Up to 6 custom-designed pages",
      "Scroll-linked motion & transitions",
      "Interactive pricing & service flows",
      "Technical SEO & structured schema",
      "Cloudflare Edge + 30-day support",
    ],
  },
  {
    code: "Package 03",
    name: "Custom E-Commerce & 3D",
    price: "140,000",
    timeline: "2–4 weeks",
    fit: "Stores & configurators",
    featured: false,
    desc: "A full-stack online store or interactive 3D WebGL product configurator, engineered for scale and high conversion.",
    features: [
      "Unlimited SKU catalog & live search",
      "3D WebGL / Three.js product viewer",
      "WhatsApp / payment gateway checkout",
      "Admin dashboard & D1 database",
      "Priority performance & SEO audit",
    ],
  },
];

const INCLUDED = [
  {
    num: "01",
    title: "Bespoke design system",
    desc: "No themes or recycled templates. Every screen, type pairing and motion detail is designed around your brand.",
  },
  {
    num: "02",
    title: "Edge-fast engineering",
    desc: "Hand-coded Next.js front ends deployed on Cloudflare's global edge, with 95+ Lighthouse as the target.",
  },
  {
    num: "03",
    title: "Built-in search visibility",
    desc: "Semantic structure, schema, sitemaps and OpenGraph cards configured so every page is ready to be found.",
  },
  {
    num: "04",
    title: "Launch & aftercare",
    desc: "Domain connection, SSL, analytics and a personal walkthrough — plus 30 days of post-launch support.",
  },
];

const HERO_POINTS = ["Bespoke design", "Edge hosting included", "Fixed LKR quote"];

export default function PricingPage() {
  return (
    <div className="flex w-full flex-col">
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="relative isolate overflow-hidden border-b border-sums-line bg-sums-bg pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,transparent_88%)]"
        />
        <div
          aria-hidden="true"
          className="orb -right-[8%] -top-[22%] -z-10 h-[580px] w-[580px] bg-[#ffb38f]/45"
        />
        <div
          aria-hidden="true"
          className="orb -left-[10%] bottom-[-30%] -z-10 h-[420px] w-[420px] bg-[#b9cbc6]/40"
        />

        <div className="shell relative">
          <Reveal y={14} className="flex flex-wrap items-center justify-between gap-4">
            <span className="eyebrow text-sums-acc">
              Pricing // Sri Lanka LKR
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-sums-line bg-sums-paper/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sums-acc" />
              One-time investment · No hidden fees
            </span>
          </Reveal>

          <h1 className="mt-9 font-display text-[clamp(3rem,7.8vw,7.9rem)] font-medium leading-[0.92] tracking-[-0.048em] text-sums-ink">
            <MaskLine>Transparent pricing.</MaskLine>
            <MaskLine delay={0.08}>
              <span className="serif-accent font-normal tracking-[-0.02em] text-sums-acc">
                Zero
              </span>{" "}
              surprises.
            </MaskLine>
          </h1>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
            <Reveal delay={0.15} className="lg:col-span-7">
              <p className="max-w-[600px] text-[16px] leading-[1.78] text-sums-ink-2 sm:text-[17px]">
                Every website is custom-designed and engineered with Next.js,
                TypeScript and Cloudflare Pages. Pick the package that fits your
                ambition — or tell us what you need and we&apos;ll shape a
                fixed quote around it.
              </p>
            </Reveal>

            <Reveal delay={0.22} className="lg:col-span-5">
              <div className="flex flex-wrap gap-x-6 gap-y-3 lg:justify-end">
                {HERO_POINTS.map((point) => (
                  <span
                    key={point}
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sums-ink"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-sums-acc/10 text-sums-acc">
                      <Check className="h-3 w-3" />
                    </span>
                    {point}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------- Packages ----------------------------- */}
      <section className="relative border-b border-sums-line bg-sums-paper py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
            {PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.code} delay={idx * 0.1} y={38} className="h-full">
                <TiltCard
                  maxTilt={3.5}
                  glow={
                    pkg.featured
                      ? "rgba(255, 74, 18, 0.3)"
                      : "rgba(255, 74, 18, 0.13)"
                  }
                  className={`relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border p-7 sm:p-8 ${
                    pkg.featured
                      ? "border-sums-acc/40 bg-sums-dark text-sums-dark-ink shadow-premium"
                      : "border-sums-line bg-sums-bg/80 text-sums-ink shadow-[0_20px_50px_-38px_rgba(18,17,15,0.45)]"
                  }`}
                >
                  {pkg.featured && (
                    <>
                      <div
                        aria-hidden="true"
                        className="orb -right-16 -top-20 h-64 w-64 bg-sums-acc/35"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]"
                      />
                    </>
                  )}

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-sums-acc">
                        {pkg.code}
                      </span>
                      {pkg.featured ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sums-acc px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
                          <Spark className="h-2.5 w-2.5" /> Most popular
                        </span>
                      ) : (
                        <span className="rounded-full border border-sums-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-sums-ink-2">
                          {pkg.fit}
                        </span>
                      )}
                    </div>

                    <h2 className="sums-h3 mt-6 text-[clamp(1.65rem,2.2vw,2.05rem)]">
                      {pkg.name}
                    </h2>

                    <div className="mt-5 flex items-start gap-2">
                      <span
                        className={`mt-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                          pkg.featured ? "text-sums-dark-2" : "text-sums-ink-2"
                        }`}
                      >
                        LKR
                      </span>
                      <span className="font-display text-[clamp(2.7rem,4.1vw,4rem)] font-medium leading-none tracking-[-0.055em]">
                        {pkg.price}
                        <span className="text-sums-acc">+</span>
                      </span>
                    </div>

                    <div
                      className={`mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.13em] ${
                        pkg.featured ? "text-sums-dark-2" : "text-sums-ink-2"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <svg viewBox="0 0 24 24" className="h-3 w-3 text-sums-acc" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <circle cx="12" cy="12" r="8.5" />
                          <path d="M12 7.5V12l3 2" strokeLinecap="round" />
                        </svg>
                        {pkg.timeline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.fit}</span>
                    </div>

                    <p
                      className={`mt-5 text-[14.5px] leading-[1.75] ${
                        pkg.featured ? "text-sums-dark-2" : "text-sums-ink-2"
                      }`}
                    >
                      {pkg.desc}
                    </p>

                    <div
                      className={`my-7 h-px w-full ${
                        pkg.featured ? "bg-sums-dark-line" : "bg-sums-line"
                      }`}
                    />

                    <ul className="flex flex-1 flex-col gap-3.5">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-[14px] leading-snug">
                          <span
                            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                              pkg.featured
                                ? "bg-sums-acc text-white"
                                : "bg-sums-ink text-sums-paper"
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span className={pkg.featured ? "text-sums-dark-ink/90" : "text-sums-ink/90"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <MagneticWrap strength={0.08} className="w-full">
                        <a
                          href={buildStudioWhatsAppUrl(
                            `Hi Aqua IT Solutions, I'd like to order the ${pkg.name} (Rs. ${pkg.price}+) website package.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn group w-full justify-between !pl-6 !pr-2 ${
                            pkg.featured
                              ? "btn-acc"
                              : "bg-sums-ink text-sums-paper hover:bg-sums-acc"
                          }`}
                        >
                          <span>Order {pkg.name}</span>
                          <span
                            className={`btn-arrow ${
                              pkg.featured
                                ? ""
                                : "bg-sums-acc text-white group-hover:bg-white group-hover:text-sums-ink"
                            }`}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </a>
                      </MagneticWrap>
                      <p
                        className={`mt-4 text-center font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                          pkg.featured ? "text-sums-dark-2" : "text-sums-ink-2"
                        }`}
                      >
                        Free scoping conversation included
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10 flex flex-col items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-ink-2 sm:flex-row sm:items-center">
            <Link href="/work" className="link-line inline-flex items-center gap-2 text-sums-ink hover:text-sums-acc">
              ← Inspect shipped websites
            </Link>
            <span>Custom quotes available for complex platforms</span>
          </Reveal>
        </div>
      </section>

      {/* --------------------------- Always included --------------------------- */}
      <section className="relative bg-sums-bg py-20 sm:py-24 lg:py-28">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow mb-5 block text-sums-acc">
                In every package
              </span>
              <h2 className="sums-h2 text-[clamp(2.2rem,4.2vw,4rem)] text-sums-ink">
                <MaskLine>Everything a serious</MaskLine>
                <MaskLine delay={0.08}>
                  website{" "}
                  <span className="serif-accent font-normal text-sums-acc">
                    needs.
                  </span>
                </MaskLine>
              </h2>
            </div>
            <p className="max-w-[360px] text-sm leading-[1.75] text-sums-ink-2">
              Regardless of scope, these four standards are built into every
              Aqua project — from a single landing page to a full storefront.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-sums-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item, i) => (
              <Reveal
                key={item.num}
                delay={i * 0.07}
                y={26}
                className="group relative flex flex-col justify-between gap-10 rounded-[1.6rem] border border-sums-line bg-sums-paper p-6 transition-colors duration-500 hover:border-sums-ink sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sums-acc/10 text-sums-acc transition-colors duration-500 group-hover:bg-sums-acc group-hover:text-white">
                    <AsteriskMark className="h-4 w-4 transition-transform duration-700 ease-sums group-hover:rotate-90" />
                  </span>
                  <span className="font-mono text-[10px] text-sums-ink-2">{item.num}</span>
                </div>
                <div>
                  <h3 className="sums-h3 text-xl text-sums-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-sums-ink-2">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] border border-sums-line bg-sums-paper px-6 py-7 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h3 className="sums-h3 text-xl text-sums-ink sm:text-2xl">
                  Not sure which package fits?
                </h3>
                <p className="mt-1.5 max-w-[520px] text-sm leading-relaxed text-sums-ink-2">
                  Describe your idea in a WhatsApp message. We&apos;ll suggest the
                  right scope, timeline and fixed LKR quote — usually within one
                  conversation.
                </p>
              </div>
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink group shrink-0 !pl-6 !pr-2"
              >
                <span>Ask the founder</span>
                <span className="btn-arrow">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SumsCTA compact />
    </div>
  );
}
