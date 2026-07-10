"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Preloader /> — full-screen brand reveal on first paint
 * ─────────────────────────────────────────────────────────────────────────────
 *  A white curtain with the pulsing wordmark and a thin sky-blue progress
 *  bar. After ~1.6 s it slides up (agency-style ease curve) to reveal
 *  the hero. Because it is part of the server-rendered HTML, it also
 *  masks any flash while fonts / the 3D chunk warm up.
 *
 *    • Scroll is locked while the curtain is up, released on exit.
 *    • `prefers-reduced-motion` users skip it (removed on first effect).
 *    • Only runs on hard loads — client-side route changes never
 *      remount the root layout, so navigation stays instant.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { siteConfig } from "@/lib/site";

/** How long the curtain holds before sliding away (ms). */
const HOLD_MS = 1600;

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Accessibility: reduced-motion users get straight to the content.
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setVisible(false);
      document.documentElement.style.overflow = "";
    }, HOLD_MS);

    return () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden
          exit={{ y: "-100%" }}
          // The classic "expensive" curtain ease — fast middle, soft ends.
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[999] grid place-items-center bg-white"
        >
          <div className="flex flex-col items-center gap-8">
            {/* Pulsing official wordmark — the curtain is white, so the
                logo's rectangular white background is invisible. */}
            <motion.div
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/brand/logo.png"
                alt={siteConfig.name}
                width={521}
                height={185}
                priority
                className="h-14 w-auto"
              />
            </motion.div>

            {/* Thin sky-blue progress bar timed to the curtain hold. */}
            <div className="h-0.5 w-44 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: HOLD_MS / 1000 - 0.25, ease: "easeInOut" }}
                className="h-full rounded-full bg-accent-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
