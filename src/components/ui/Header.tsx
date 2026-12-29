"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { STUDIO_WHATSAPP_URL } from "@/lib/constants";

const LINKS = [
  { label: "Services", href: "/#architecture" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Studio", href: "/#team" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-sums-bg/90 backdrop-blur-md border-b border-sums-line">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 h-14 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-sm sm:text-base font-medium tracking-tight text-sums-ink shrink-0"
        >
          Aqua <span className="text-sums-ink-3 mx-1">|</span> IT Solutions
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm">
          {LINKS.map((item) => {
            const active =
              !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors duration-200 ${
                  active
                    ? "text-sums-ink font-semibold"
                    : "text-sums-ink-2 hover:text-sums-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={STUDIO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-sums-acc hover:opacity-80 transition-opacity"
          >
            <span>Request quote</span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden text-xs font-mono uppercase tracking-wider px-2.5 py-1.5 border border-sums-line rounded text-sums-ink"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-sums-bg border-b border-sums-line px-5 py-6 flex flex-col gap-4"
          >
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-lg font-display text-sums-ink py-1 border-b border-sums-line"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={STUDIO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-sums-acc text-white px-4 py-2.5 text-sm font-medium mt-2"
            >
              Request quote →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
