import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <AboutSummary /> — brief company introduction on the Home page
 * ─────────────────────────────────────────────────────────────────────────────
 *  Two-column layout: narrative + differentiators on the left, real site
 *  photography from the company profile on the right.
 *
 *  All facts below come from official documents in the company profile:
 *  CAC incorporation (RC 688521, 2007), equipment schedule (100+ owned
 *  units, one-week mobilisation) and compliance certificates (FIRS tax
 *  clearance, PENCOM, ITF, NSITF, BPP registration).
 * ─────────────────────────────────────────────────────────────────────────────
 */

const differentiators = [
  "Incorporated in 2007 (RC 688521) — nearly two decades of delivery",
  "Owned fleet of 100+ plant & equipment units, mobilised within one week",
  "Roads, bridges, dams and buildings for federal, state and private clients",
  "Fully compliant — FIRS, PENCOM, ITF, NSITF and BPP registered",
];

export default function AboutSummary() {
  return (
    <section
      aria-labelledby="about-summary-heading"
      className="bg-white py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* ── Left: narrative ──────────────────────────────────────────── */}
        <FadeIn>
          <SectionHeading
            eyebrow="Who We Are"
            id="about-summary-heading"
            title="A Trusted Partner for Critical Infrastructure"
            description="Gas Contracting Company Limited exists to deliver sustainable, high-quality infrastructure and engineering solutions that drive economic growth and community development across Nigeria."
          />

          {/* Differentiator checklist. */}
          <ul className="mt-8 space-y-4">
            {differentiators.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 shrink-0 text-accent-500"
                  aria-hidden
                />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 text-base font-bold text-brand-700 transition hover:text-brand-950"
          >
            Learn More About Us
            <ArrowRight size={18} aria-hidden />
          </Link>
        </FadeIn>

        {/* ── Right: real site photography from the company profile ────── */}
        <FadeIn delay={0.15}>
          <figure className="relative">
            <Image
              src="/images/tower-crane.jpg"
              alt="Tower crane erecting bridge parapets on a company project site"
              width={960}
              height={720}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />

            {/* Floating badge — incorporation year from the CAC certificate. */}
            <figcaption className="absolute -bottom-8 left-6 max-w-[230px] rounded-xl bg-accent-500 p-6 shadow-xl">
              <p className="text-4xl font-extrabold text-brand-950">2007</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-brand-900">
                Incorporated and delivering in Nigeria ever since
              </p>
            </figcaption>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
