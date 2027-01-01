"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { STUDIO_WHATSAPP_URL, STUDIO_EMAIL, STUDIO_EMAIL_HREF, STUDIO_PHONE_DISPLAY, STUDIO_PHONE_HREF } from "@/lib/constants";
import { scrollToHash, scrollToTop } from "@/lib/scroll";
import { EASE_EXPO, EASE_PREMIUM, MagneticWrap } from "@/components/ui/MotionPrimitives";
import { ArrowUpRight, Spark } from "@/components/ui/Icons";

const LINKS = [
  { label: "Services", href: "/#architecture", section: "architecture", index: "01" },
  { label: "Work", href: "/work", section: "work", index: "02" },
  { label: "Process", href: "/#process", section: "process", index: "03" },
  { label: "Pricing", href: "/pricing", section: "", index: "04" },
  { label: "Studio", href: "/#team", section: "team", index: "05" },
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-500 ${
          light
            ? "bg-sums-dark-ink text-sums-dark group-hover:bg-sums-acc group-hover:text-white"
            : "bg-sums-ink text-sums-paper group-hover:bg-sums-acc group-hover:text-white"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]" aria-hidden="true">
          <path
            d="M12 3.2c2.5 2.8 4.3 4.9 4.3 7a4.3 4.3 0 0 1-8.6 0c0-2.1 1.8-4.2 4.3-7Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M4 19.2c1.8 0 1.9-1.6 3.7-1.6s1.9 1.6 3.7 1.6 1.9-1.6 3.7-1.6 1.9 1.6 3.7 1.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-semibold tracking-[-0.035em] ${
            light ? "text-sums-dark-ink" : "text-sums-ink"
          }`}
        >
          AQUA <span className="text-sums-acc">IT</span>
        </span>
        <span
          className={`mt-1 font-mono text-[9px] uppercase tracking-[0.26em] ${
            light ? "text-sums-dark-2" : "text-sums-ink-2"
          }`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const ids = ["architecture", "work", "process", "team", "faq"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeIndex = (() => {
    if (pathname === "/work") return 1;
    if (pathname === "/pricing") return 3;
    if (pathname === "/" && activeSection) {
      return LINKS.findIndex((l) => l.section === activeSection);
    }
    return -1;
  })();

  const pillIndex = hovered ?? activeIndex;
  const solid = scrolled || pathname !== "/";

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      const hash = href.slice(1);
      scrollToHash(hash);
      window.history.replaceState(null, "", href);
      setActiveSection(hash.replace("#", ""));
    }
    setOpen(false);
  };

  const handleMobileNav = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      setOpen(false);
      window.setTimeout(() => {
        scrollToHash(href.slice(1));
        window.history.replaceState(null, "", href);
      }, 420);
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? "border-sums-line bg-sums-bg/80 shadow-[0_18px_50px_-38px_rgba(18,17,15,0.55)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-20">
          <Link
            href="/"
            aria-label="Aqua IT Solutions — home"
            className="group shrink-0"
            onClick={(event) => {
              if (pathname === "/") {
                event.preventDefault();
                scrollToTop();
              }
            }}
          >
            <BrandMark />
          </Link>

          {/* Desktop floating pill nav */}
          <nav
            aria-label="Primary"
            className="relative hidden items-center gap-0.5 rounded-full border border-sums-line bg-sums-paper/60 p-1.5 backdrop-blur-md lg:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {LINKS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(i)}
                onClick={(e) => handleNav(e, item.href)}
                aria-current={activeIndex === i ? "page" : undefined}
                className={`relative z-10 rounded-full px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-300 ${
                  pillIndex === i ? "text-sums-paper" : "text-sums-ink-2 hover:text-sums-ink"
                }`}
              >
                {pillIndex === i && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-sums-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.6 }}
                  />
                )}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <MagneticWrap className="hidden sm:inline-flex" strength={0.14}>
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink !min-h-[2.9rem] !py-1.5 !pl-5 !pr-1.5 text-[13px]"
              >
                <span>Start a project</span>
                <span className="btn-arrow !h-8 !w-8">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="group relative grid h-11 w-11 place-items-center rounded-full border border-sums-line bg-sums-paper/70 text-sums-ink transition-colors hover:border-sums-ink lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.62, ease: EASE_EXPO }}
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-sums-dark text-sums-dark-ink lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 top-[-10%] h-80 w-80 rounded-full bg-sums-acc/30 blur-[110px]"
              aria-hidden="true"
            />

            <div className="shell relative flex h-[72px] shrink-0 items-center justify-between border-b border-sums-dark-line">
              <Link href="/" onClick={() => setOpen(false)} aria-label="Aqua IT Solutions — home">
                <BrandMark light />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-sums-dark-line text-sums-dark-ink transition-colors hover:border-sums-acc hover:text-sums-acc"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center py-8">
              <div className="flex flex-col">
                {LINKS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.18 + i * 0.06, ease: EASE_PREMIUM }}
                    className="border-b border-sums-dark-line last:border-b-0"
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleMobileNav(e, item.href)}
                      className="group flex items-center justify-between py-3.5 sm:py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] text-sums-acc">{item.index}</span>
                        <span className="sums-h2 text-[clamp(2rem,8vw,3.25rem)] text-sums-dark-ink transition-colors duration-300 group-hover:text-sums-acc">
                          {item.label}
                        </span>
                      </span>
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-sums-dark-line text-sums-dark-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-sums-acc group-hover:bg-sums-acc group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.52, ease: EASE_PREMIUM }}
                className="mt-8 flex flex-col gap-4"
              >
                <a
                  href={STUDIO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-acc w-full justify-between"
                >
                  <span>Start your project on WhatsApp</span>
                  <span className="btn-arrow">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-sums-dark-2">
                  <a href={STUDIO_EMAIL_HREF} className="link-line hover:text-sums-dark-ink">{STUDIO_EMAIL}</a>
                  <a href={STUDIO_PHONE_HREF} className="link-line hover:text-sums-dark-ink">{STUDIO_PHONE_DISPLAY}</a>
                </div>
              </motion.div>
            </nav>

            <div className="shell relative flex shrink-0 items-center justify-between border-t border-sums-dark-line py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-sums-dark-2">
              <span className="flex items-center gap-2"><Spark className="h-3 w-3 text-sums-acc" /> Sri Lanka · Worldwide</span>
              <span>Est. Studio</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
