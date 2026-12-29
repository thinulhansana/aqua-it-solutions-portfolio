"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { buildStudioWhatsAppUrl } from "@/lib/constants";

const EASE_SUMS = [0.22, 1, 0.36, 1] as const;

const PACKAGES = [
  {
    code: "PACKAGE 01",
    name: "Starter Site",
    price: "Rs. 35,000+",
    timeline: "5–7 DAYS",
    featured: false,
    desc: "Clean, high-converting single-page or landing site built with Next.js for startups, creators, and local businesses.",
    features: [
      "Custom mobile-first UI design",
      "WhatsApp & email lead capture",
      "Google SEO & OpenGraph setup",
      "Cloudflare Pages edge deployment",
      "Free SSL & domain connection",
    ],
  },
  {
    code: "PACKAGE 02",
    name: "Business Pro",
    price: "Rs. 75,000+",
    timeline: "10–14 DAYS",
    featured: true,
    desc: "Multi-page company website with bespoke editorial design, Framer Motion animations, and CMS/data integration.",
    features: [
      "Up to 6 custom-designed pages",
      "Scroll-linked motion & transitions",
      "Interactive pricing & service flows",
      "Technical SEO & structured schema",
      "Cloudflare Edge + 30-day support",
    ],
  },
  {
    code: "PACKAGE 03",
    name: "Custom E-Commerce & 3D",
    price: "Rs. 140,000+",
    timeline: "2–4 WEEKS",
    featured: false,
    desc: "Full-stack online store or interactive 3D WebGL product configurator engineered for scale and high conversion.",
    features: [
      "Unlimited SKU catalog & live search",
      "3D WebGL / Three.js product viewer",
      "WhatsApp / payment gateway checkout",
      "Admin dashboard & D1 database",
      "Priority performance & SEO audit",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16 bg-sums-bg border-b border-sums-line">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-sums-acc">
              WEBSITE DESIGN PRICING // SRI LANKA LKR
            </span>
            <h1 className="sums-h1 text-4xl sm:text-6xl text-sums-ink">
              Transparent packages. Zero template bloat.
            </h1>
            <p className="text-base sm:text-lg text-sums-ink-2 leading-relaxed max-w-2xl">
              Every website is custom-designed and engineered with Next.js,
              TypeScript, and Cloudflare Pages. Pick a package below to start.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.code}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_SUMS }}
                className={`rounded-xl border p-8 flex flex-col justify-between gap-8 ${
                  pkg.featured
                    ? "bg-sums-dark text-sums-dark-ink border-sums-dark"
                    : "bg-sums-paper text-sums-ink border-sums-line"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-sums-acc font-medium">
                      {pkg.code}
                    </span>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-0.5 rounded border ${
                        pkg.featured
                          ? "border-sums-dark-line text-sums-dark-2"
                          : "border-sums-line text-sums-ink-2"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                  </div>

                  <h2 className="sums-h3 text-2xl">{pkg.name}</h2>
                  <div className="font-display text-4xl font-medium">
                    {pkg.price}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      pkg.featured ? "text-sums-dark-2" : "text-sums-ink-2"
                    }`}
                  >
                    {pkg.desc}
                  </p>

                  <ul
                    className={`mt-4 pt-5 border-t flex flex-col gap-3 text-sm ${
                      pkg.featured ? "border-sums-dark-line" : "border-sums-line"
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-sums-acc mt-0.5">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildStudioWhatsAppUrl(
                    `Hi Aqua IT Solutions, I'd like to order the ${pkg.name} (${pkg.price}) website package.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90 active:scale-[0.98] ${
                    pkg.featured
                      ? "bg-sums-acc text-white"
                      : "bg-sums-ink text-sums-bg"
                  }`}
                >
                  Order {pkg.name} →
                </a>
              </motion.div>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/work"
              className="font-mono text-xs uppercase tracking-wider text-sums-ink hover:text-sums-acc"
            >
              ← INSPECT SHIPPED WEBSITES
            </Link>
            <span className="font-mono text-xs text-sums-ink-2">
              CUSTOM QUOTES AVAILABLE FOR COMPLEX APPS
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
