"use client";

import React from "react";
import Link from "next/link";
import {
  STUDIO_LOCATION,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_HREF,
  STUDIO_EMAIL,
  STUDIO_EMAIL_HREF,
  STUDIO_WHATSAPP_URL,
  PORTFOLIO_LINKS,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-sums-dark text-sums-dark-ink">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-sums-dark-line">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-display text-lg font-medium">
              Aqua <span className="text-sums-dark-2 mx-1">|</span> IT Solutions
            </span>
            <p className="text-sm text-sums-dark-2 max-w-sm leading-relaxed">
              Bespoke website design, Next.js e-commerce stores, 3D WebGL
              experiences, and Cloudflare edge hosting from {STUDIO_LOCATION}.
            </p>
            <div className="flex flex-col gap-1 font-mono text-xs text-sums-dark-2 pt-2">
              <a href={STUDIO_PHONE_HREF} className="hover:text-white transition-colors">
                {STUDIO_PHONE_DISPLAY}
              </a>
              <a href={STUDIO_EMAIL_HREF} className="hover:text-white transition-colors">
                {STUDIO_EMAIL}
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase tracking-wider text-sums-dark-2 mb-1">
              Studio
            </span>
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/work" className="hover:text-white">
              Selected Work
            </Link>
            <Link href="/pricing" className="hover:text-white">
              LKR Pricing Packages
            </Link>
            <a
              href={STUDIO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sums-acc hover:underline"
            >
              Request Quote →
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase tracking-wider text-sums-dark-2 mb-1">
              Live Client Builds
            </span>
            <a href={PORTFOLIO_LINKS.partsStore} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Aqua PC Parts Storefront
            </a>
            <a href={PORTFOLIO_LINKS.portal3d} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              3D Building Bay Configurator
            </a>
            <a href={PORTFOLIO_LINKS.servicesLab} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Aqua PC Solutions Platform
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-sums-dark-2">
          <span>© {year} Aqua IT Solutions. All rights reserved.</span>
          <span>Website Design &amp; Engineering · {STUDIO_LOCATION}</span>
        </div>
      </div>
    </footer>
  );
}
