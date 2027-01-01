"use client";

import React, {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------------------------------------- */
/*  Scroll reveals                                                            */
/* -------------------------------------------------------------------------- */

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  duration = 0.8,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduced ? 0.25 : duration, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * A line of display type that slides out of a clip mask when scrolled into view.
 */
export function MaskLine({
  children,
  className = "",
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the clipping wrapper, never the translated inner span — a span
  // pushed below its overflow-hidden parent would otherwise never intersect.
  const inView = useInView(ref, { once, margin: "0px 0px -12% 0px" });

  return (
    <span
      ref={ref}
      className={`block overflow-hidden pb-[0.09em] -mb-[0.09em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={reduced ? { opacity: 0 } : { y: "114%" }}
        animate={
          inView
            ? { y: "0%", opacity: 1 }
            : reduced
              ? { opacity: 0 }
              : { y: "114%", opacity: 0 }
        }
        transition={{ duration: reduced ? 0.3 : 0.95, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Magnetic hover wrapper                                                    */
/* -------------------------------------------------------------------------- */

export function MagneticWrap({
  children,
  className = "",
  strength = 0.16,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 20, mass: 0.45 });
  const sy = useSpring(y, { stiffness: 280, damping: 20, mass: 0.45 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={reduced ? undefined : { x: sx, y: sy }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3D tilt + cursor spotlight card                                           */
/* -------------------------------------------------------------------------- */

export function TiltCard({
  children,
  className = "",
  glow = "rgba(255, 74, 18, 0.16)",
  maxTilt = 4,
  perspective = 1300,
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
  maxTilt?: number;
  perspective?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 200, damping: 24, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 200, damping: 24, mass: 0.5 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;
    el.style.setProperty("--mx", `${mx}px`);
    el.style.setProperty("--my", `${my}px`);
    if (!reduced) {
      px.set(mx / rect.width - 0.5);
      py.set(my / rect.height - 0.5);
    }
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
        transformPerspective: perspective,
      }}
      className={`tilt-card group ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-layer"
        style={{ "--glow": glow } as CSSProperties}
      />
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Animated number counter                                                   */
/* -------------------------------------------------------------------------- */

function formatNumber(value: number, decimals: number, separator = true) {
  if (decimals > 0) return value.toFixed(decimals);
  const rounded = Math.round(value);
  return separator ? rounded.toLocaleString("en-US") : String(rounded);
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1900,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(() => formatNumber(0, decimals));

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(formatNumber(value, decimals));
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3.2);
      setDisplay(formatNumber(value * eased, decimals));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setDisplay(formatNumber(value, decimals));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value, decimals, duration]);

  const finalLabel = `${prefix}${formatNumber(value, decimals)}${suffix}`;

  return (
    <span
      ref={ref}
      className={`tabular-nums ${className}`}
      aria-label={finalLabel}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Infinite marquee                                                          */
/* -------------------------------------------------------------------------- */

export function Marquee({
  children,
  speed = 32,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`marquee ${reverse ? "marquee-reverse" : ""} ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
    >
      <div className="marquee-track">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
