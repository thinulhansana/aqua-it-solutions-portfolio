"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "hover" | "view";

/**
 * Editorial custom cursor: a crisp accent dot with a springy trailing ring.
 * Only activates on fine-pointer devices and never for reduced-motion users.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const stateRef = useRef({ variant: "default" as CursorVariant, label: "" });

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest?.(
        'a, button, [role="button"], [data-cursor], summary, label'
      );
      let nextVariant: CursorVariant = "default";
      let nextLabel = "";
      if (el) {
        if (el.getAttribute("data-cursor") === "view") {
          nextVariant = "view";
          nextLabel = el.getAttribute("data-cursor-label") || "View";
        } else {
          nextVariant = "hover";
        }
      }
      if (
        stateRef.current.variant !== nextVariant ||
        stateRef.current.label !== nextLabel
      ) {
        stateRef.current = { variant: nextVariant, label: nextLabel };
        setVariant(nextVariant);
        setLabel(nextLabel);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = variant === "view" ? 88 : variant === "hover" ? 54 : 34;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[10001] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.25s ease" }}
    >
      {/* Trailing ring */}
      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }}>
        <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="flex items-center justify-center rounded-full"
            animate={{
              width: ringSize,
              height: ringSize,
              scale: pressed ? 0.82 : 1,
              backgroundColor:
                variant === "view" ? "rgba(255, 74, 18, 1)" : "rgba(255, 74, 18, 0)",
              borderColor:
                variant === "view" ? "rgba(255, 74, 18, 1)" : "rgba(255, 74, 18, 0.85)",
            }}
            transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.6 }}
            style={{ borderWidth: 1.5, borderStyle: "solid" }}
          >
            {variant === "view" && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
              >
                {label}
              </motion.span>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Precision dot */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x, y, opacity: variant === "view" ? 0 : 1 }}
      >
        <div
          className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sums-acc"
          style={{
            width: variant === "hover" ? 5 : 6,
            height: variant === "hover" ? 5 : 6,
          }}
        />
      </motion.div>
    </div>
  );
}
