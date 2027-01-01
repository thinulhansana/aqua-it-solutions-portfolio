"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  STUDIO_LOCATION,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_HREF,
  STUDIO_EMAIL,
  STUDIO_EMAIL_HREF,
  STUDIO_WHATSAPP_URL,
  PORTFOLIO_LINKS,
} from "@/lib/constants";
import { scrollToHash, scrollToTop } from "@/lib/scroll";
import { ArrowUp, ArrowUpRight, Spark } from "@/components/ui/Icons";

const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Selected Work", href: "/work" },
  { label: "LKR Pricing", href: "/pricing" },
  { label: "Our Studio", href: "/#team" },
];

const BUILDS = [
  { label: "Aqua PC Parts Storefront", href: PORTFOLIO_LINKS.partsStore },
  { label: "3D Interactive Builder Portal", href: PORTFOLIO_LINKS.portal3d },
  { label: "Aqua PC Solutions Platform", href: PORTFOLIO_LINKS.servicesLab },
];

export default function Footer() {
  const [time, setTime] = useState("");
  const pathname = usePathname();

  const handleExplore = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname !== "/") return;
    if (href === "/") {
      event.preventDefault();
      scrollToTop();
      window.history.replaceState(null, "", "/");
      return;
    }
    if (href.startsWith("/#")) {
      event.preventDefault();
      scrollToHash(href.slice(1));
      window.history.replaceState(null, "", href.slice(1));
    }
  };

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Colombo",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime("");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-sums-dark text-sums-dark-ink">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-sums-acc/70 to-transparent" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 bottom-[-20%] h-[420px] w-[420px] rounded-full bg-sums-acc/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="shell relative pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-sums-dark-line pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-5 lg:col-span-4">
            <Link href="/" aria-label="Aqua IT Solutions — home" className="group flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sums-dark-ink text-sums-dark transition-colors duration-500 group-hover:bg-sums-acc group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M12 3.2c2.5 2.8 4.3 4.9 4.3 7a4.3 4.3 0 0 1-8.6 0c0-2.1 1.8-4.2 4.3-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M4 19.2c1.8 0 1.9-1.6 3.7-1.6s1.9 1.6 3.7 1.6 1.9-1.6 3.7-1.6 1.9 1.6 3.7 1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-[-0.035em] text-sums-dark-ink">
                  AQUA <span className="text-sums-acc">IT</span>
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.26em] text-sums-dark-2">
                  Solutions
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-[15px] leading-relaxed text-sums-dark-2">
              An independent web studio from {STUDIO_LOCATION}, crafting bespoke
              Next.js websites, e-commerce stores and 3D experiences that make
              brands impossible to ignore.
            </p>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-sums-dark-line bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-dark-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#49d29b] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#49d29b]" />
              </span>
              Available for new projects
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sums-dark-2/70">
                Explore
              </span>
              {EXPLORE.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleExplore(event, item.href)}
                  className="link-line w-fit text-sm text-sums-dark-ink/85 hover:text-sums-dark-ink"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sums-dark-2/70">
                Live Builds
              </span>
              {BUILDS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line w-fit text-sm text-sums-dark-ink/85 hover:text-sums-dark-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sums-acc hover:text-white"
              >
                Request a quote <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sums-dark-2/70">
                Direct Line
              </span>
              <a href={STUDIO_EMAIL_HREF} className="link-line w-fit text-sm text-sums-dark-ink/85 hover:text-sums-dark-ink">
                {STUDIO_EMAIL}
              </a>
              <a href={STUDIO_PHONE_HREF} className="link-line w-fit text-sm text-sums-dark-ink/85 hover:text-sums-dark-ink">
                {STUDIO_PHONE_DISPLAY}
              </a>
              <span className="text-sm text-sums-dark-2">{STUDIO_LOCATION} · Working worldwide</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-dark-2/70">
                Colombo, LK {time ? `— ${time}` : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Oversized brand watermark */}
        <div className="relative select-none overflow-hidden py-8 sm:py-10" aria-hidden="true">
          <div className="flex items-center justify-center whitespace-nowrap font-display text-[clamp(2rem,7.1vw,6.8rem)] font-medium leading-none tracking-[-0.055em] text-sums-dark-ink/[0.09]">
            AQUA IT SOLUTIONS
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sums-dark via-transparent to-transparent" />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-sums-dark-line py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-dark-2 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Aqua IT Solutions. All rights reserved.</span>
          <span className="hidden items-center gap-2 md:inline-flex">
            <Spark className="h-3 w-3 text-sums-acc" /> Design × Engineering · Built in Sri Lanka
          </span>
          <button
            type="button"
            onClick={() => scrollToTop()}
            className="group inline-flex items-center gap-2 text-sums-dark-ink transition-colors hover:text-sums-acc"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-sums-dark-line transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-sums-acc group-hover:bg-sums-acc group-hover:text-white">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
