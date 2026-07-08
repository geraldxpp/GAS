"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <StatsSection /> — animated impact counters
 * ─────────────────────────────────────────────────────────────────────────────
 *  Dark navy proof-point band. Each figure counts up from 0 the first
 *  time it scrolls into view, using framer-motion’s `animate()` +
 *  `useInView`. Numbers are written directly to the DOM node via
 *  `onUpdate` — no per-frame React re-renders.
 *
 *  Accessibility: users with `prefers-reduced-motion` see the final
 *  values immediately, with no count-up.
 *
 *  Figures are derived from the official company profile (2026):
 *    - Years: incorporated 23 April 2007 (CAC certificate).
 *    - ₦11B+: sum of the executed-projects schedule (₦11.48B).
 *    - 100+ equipment units: company-owned plant list (105 units).
 *    - States: Plateau, FCT, Delta, Nasarawa, Katsina, Adamawa, Anambra +
 *      client engagements beyond.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

import SectionHeading from "@/components/shared/SectionHeading";

type Stat = {
  value: number;
  /** Rendered before the number, e.g. "₦" → "₦11B+". */
  prefix?: string;
  /** Rendered after the number, e.g. "+" → "19+". */
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  { value: 19, suffix: "", label: "Years of Engineering Delivery" },
  { value: 11, prefix: "₦", suffix: "B+", label: "Contract Value Executed" },
  { value: 100, suffix: "+", label: "Owned Plant & Equipment Units" },
  { value: 8, suffix: "+", label: "States Served Across Nigeria" },
];

/** Compact formatter: 1_000_000 → "1M", 1_500 → "1.5K". */
const formatValue = (n: number) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

/** A single counting figure. Extracted so each stat owns its own refs. */
function StatCounter({ value, prefix, suffix, label }: Stat) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(numberRef, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = numberRef.current;
    if (!node || !isInView) return;

    // Reduced motion → skip the animation, show the final figure.
    if (prefersReducedMotion) {
      node.textContent = formatValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = formatValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, value, prefersReducedMotion]);

  return (
    <div className="text-center">
      <p className="text-4xl font-extrabold tracking-tight text-accent-400 sm:text-5xl">
        {prefix}
        {/* Span starts at 0 and is mutated imperatively by the animation. */}
        <span ref={numberRef}>0</span>
        {suffix}
      </p>
      <p className="mt-3 text-sm font-medium text-slate-300">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="relative overflow-hidden bg-brand-950 py-24"
    >
      {/* Decorative blueprint grid, consistent with the hero. */}
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Track Record"
          id="stats-heading"
          title="Delivery You Can Measure"
          align="center"
          dark
        />

        {/* 2-up on mobile, 4-up on desktop. */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
