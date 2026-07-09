import Link from "next/link";
import { ArrowRight, ChevronDown, Landmark, MapPin, ShieldCheck } from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import Magnetic from "@/components/motion/Magnetic";
import Hero3D from "@/components/three/Hero3D";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Hero /> — Home page opening section
 * ─────────────────────────────────────────────────────────────────────────────
 *  Two-column on desktop, stacked on mobile:
 *    left / top     → headline, mission copy and magnetic CTAs
 *    right / below  → <Hero3D />, an interactive 3D construction site
 *
 *  The 3D scene renders on ALL screen sizes. On phones it takes a
 *  bounded slice of the viewport (h-[46vh]) below the text and runs in
 *  non-interactive auto-rotate mode (decided inside Hero3D), so it can
 *  never block scrolling or overwhelm a small GPU.
 *
 *  Backdrop: layered navy gradients + CSS "blueprint grid" + amber glow.
 *  Entrance: each block staggers in via the shared <FadeIn> wrapper.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-svh items-center overflow-hidden bg-brand-950"
    >
      {/* ── Decorative background layers (aria-hidden) ─────────────────── */}
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-brand-900/40 via-transparent to-brand-950"
      />
      <div
        aria-hidden
        className="absolute -top-40 right-[-12%] h-[480px] w-[480px] rounded-full bg-accent-500/10 blur-3xl"
      />

      {/* ── Content grid ───────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-28 pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        {/* ── Left: messaging ──────────────────────────────────────────── */}
        <div>
          {/* Location badge — grounds the brand geographically. */}
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-200">
              <MapPin size={14} className="text-accent-400" aria-hidden />
              Headquartered in Abuja · Operating Nationwide
            </p>
          </FadeIn>

          {/* Primary headline — the single most important line on the site. */}
          <FadeIn delay={0.1}>
            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-[3.4rem]">
              Building the Infrastructure That Powers{" "}
              <span className="text-accent-400">Nigeria’s Growth.</span>
            </h1>
          </FadeIn>

          {/* Supporting copy — condensed mission statement. */}
          <FadeIn delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              GAS Contracting Company Limited is an engineering design and
              construction company delivering roads, bridges, dams, buildings
              and urban infrastructure — executed safely, to specification
              and on schedule for federal, state and private sector clients
              since 2007.
            </p>
          </FadeIn>

          {/* Call-to-action row — <Magnetic> makes each button subtly
              chase the cursor on approach. Swap the inner links for
              shadcn/ui <Button> when installed. */}
          <FadeIn delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-8 py-4 text-base font-bold text-brand-950 transition hover:bg-accent-400"
                >
                  View Our Projects
                  <ArrowRight size={18} aria-hidden />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-8 py-4 text-base font-semibold text-white transition hover:border-accent-400 hover:text-accent-400"
                >
                  Explore Our Services
                </Link>
              </Magnetic>
            </div>
          </FadeIn>

          {/* Trust strip — quick credibility signals for B2B/B2G visitors.
              RC number and year are from the CAC Certificate of Incorporation. */}
          <FadeIn delay={0.45}>
            <ul className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm font-medium text-slate-300">
              <li className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-accent-400" aria-hidden />
                RC 688521 · Incorporated 2007
              </li>
              <li className="flex items-center gap-2">
                <Landmark size={18} className="text-accent-400" aria-hidden />
                Federal, State &amp; Private Sector Clients
              </li>
            </ul>
          </FadeIn>
        </div>

        {/* ── Right (desktop) / below text (mobile): 3D construction site.
            Bounded, responsive heights prevent layout shift while the 3D
            chunk loads and stop the canvas swallowing a phone viewport. */}
        <FadeIn delay={0.25}>
          <div className="h-[46vh] min-h-[320px] w-full sm:h-[52vh] lg:h-[560px]">
            <Hero3D />
          </div>
        </FadeIn>
      </div>

      {/* Scroll cue — purely decorative. */}
      <ChevronDown
        aria-hidden
        size={28}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-slate-400"
      />
    </section>
  );
}
