"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { WorkItem } from "@/lib/work";
import { EASE_PREMIUM } from "./MotionPrimitives";
import { ArrowUpRight } from "./Icons";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({
  item,
  index = 0,
  delay = 0,
}: {
  item: WorkItem;
  index?: number;
  delay?: number;
}) {
  const isExternal = item.href.startsWith("http");

  const inner = (
    <>
      <div className="relative">
        <ProjectPreview visual={item.visual} domain={item.domain} />
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-1 sm:px-3 sm:pb-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sums-acc">
            {item.code} / {item.category}
          </span>
          <span className="hidden font-mono text-[10px] text-sums-ink-2 sm:inline">
            {item.shortStack}
          </span>
        </div>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="sums-h3 text-[clamp(1.45rem,2.15vw,1.95rem)] text-sums-ink transition-colors duration-300 group-hover:text-sums-acc">
            {item.title}
          </h3>
          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sums-line text-sums-ink transition-all duration-500 ease-sums group-hover:rotate-45 group-hover:border-sums-acc group-hover:bg-sums-acc group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 max-w-[54ch] text-sm leading-[1.72] text-sums-ink-2">
          {item.desc}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-sums-line pt-4 sm:mt-5">
          {item.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-sums-line bg-sums-bg/70 px-2.5 py-1 font-mono text-[10px] text-sums-ink-2"
            >
              {metric}
            </span>
          ))}
          <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sums-ink opacity-0 transition-all duration-500 ease-sums group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex sm:-translate-x-2">
            {item.cta} <ArrowUpRight className="h-3 w-3 text-sums-acc" />
          </span>
        </div>
      </div>
    </>
  );

  const linkClass =
    "flex h-full flex-col gap-3 rounded-[1.85rem] border border-sums-line bg-sums-paper p-3 transition-[border-color,box-shadow,transform] duration-500 ease-sums group-hover:-translate-y-1.5 group-hover:border-sums-ink/25 group-hover:shadow-premium sm:gap-4 sm:p-4";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay: delay + (index % 2) * 0.08, ease: EASE_PREMIUM }}
      className="group h-full"
    >
      {isExternal ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="view"
          data-cursor-label={item.cta}
          className={linkClass}
        >
          {inner}
        </a>
      ) : (
        <Link
          href={item.href}
          data-cursor="view"
          data-cursor-label={item.cta}
          className={linkClass}
        >
          {inner}
        </Link>
      )}
    </motion.article>
  );
}
