"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Weighted, buttery smooth scrolling powered by Lenis.
 * Disabled automatically for users who prefer reduced motion.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      smoothWheel: true,
      anchors: { offset: -88 },
      respectReducedMotion: true,
    });

    window.__lenis = lenis;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, {
        offset: -88,
        duration: 1.25,
      });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    // Recalculate dimensions after route transitions and honour deep links.
    const id = window.setTimeout(() => {
      window.__lenis?.resize();
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        const target = document.querySelector(hash);
        if (target) {
          window.__lenis?.scrollTo(target as HTMLElement, {
            offset: -84,
            immediate: true,
          });
        }
      }
    }, 180);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
