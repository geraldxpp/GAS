import Image from "next/image";
import {
  DraftingCompass,
  Eye,
  HardHat,
  Handshake,
  Leaf,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import CtaBanner from "@/components/shared/CtaBanner";
import { siteConfig } from "@/lib/site";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ABOUT US PAGE — Task B
 * ─────────────────────────────────────────────────────────────────────────────
 *  Page flow (top → bottom):
 *    1. <PageHeader />   — dark banner, consistent with the Home hero
 *    2. Who We Are       — company narrative + head-office visual
 *    3. Mission & Vision — side-by-side statement cards
 *    4. Core Values      — precision, integrity, safety, sustainability
 *    5. HSE Commitment   — dedicated safety band (key B2B/B2G signal)
 *    6. <CtaBanner />    — closing conversion prompt
 *
 *  The company narrative is drawn from the official company profile:
 *  incorporation details (CAC, RC 688521), operations history and the
 *  equipment schedule.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ── Core values — data-driven so values can be edited without touching JSX. */
type CoreValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const coreValues: CoreValue[] = [
  {
    icon: DraftingCompass,
    title: "Precision Engineering",
    description:
      "Every design decision, method statement and pour is measured against exacting technical standards. We build once — correctly.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    description:
      "Transparent tendering, honest reporting and contracts honoured to the letter. Our word is part of our infrastructure.",
  },
  {
    icon: HardHat,
    title: "Safety First",
    description:
      "No deadline outranks a life. Rigorous HSE planning and daily enforcement protect our people, partners and host communities.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We engineer for the long term — minimising environmental impact and leaving assets communities can rely on for generations.",
  },
];

/* ── HSE bullet points shown in the safety band. */
const hsePractices = [
  "Site-specific HSE plans and audited method statements for every scope",
  "Daily toolbox briefings and mandatory PPE enforcement on all sites",
  "Continuous training toward a zero lost-time-injury (LTI) standard",
  "Environmental controls integrated into planning, not bolted on after",
];

export default function About() {
  return (
    <>
      {/* ── 1. Page banner ─────────────────────────────────────────────── */}
      <PageHeader
        eyebrow="About Us"
        title="Engineering With Precision. Delivering With Integrity."
        description="Gas Contracting Company Limited is an engineering design and construction firm headquartered in Abuja, serving federal, state and private sector clients nationwide since 2007."
      />

      {/* ── 2. Who We Are ──────────────────────────────────────────────── */}
      <section aria-labelledby="who-we-are-heading" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Who We Are"
              id="who-we-are-heading"
              title="Built to Deliver Nigeria’s Most Demanding Infrastructure"
            />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                Incorporated in Nigeria on 23 April 2007 (RC 688521), Gas
                Contracting Company Limited is an engineering design and
                construction company headquartered in Abuja. Privately owned,
                the company enjoys the financial and technical backing of
                strong financial institutions and investors from both Nigeria
                and Lebanon.
              </p>
              <p>
                Our directors and engineers have delivered for private,
                public, industrial and commercial clients at every level —
                with deep specialisation in roads and bridges, alongside dam
                rehabilitation, buildings and urban infrastructure. A
                company-owned fleet of over 100 plant and equipment units can
                be mobilised to any project in Nigeria within one week.
              </p>
            </div>
          </FadeIn>

          {/* Company-owned haulage fleet — from the official profile. */}
          <FadeIn delay={0.15}>
            <figure>
              <Image
                src="/images/fleet.jpg"
                alt="Rows of company-owned articulated dump trucks lined up on site"
                width={960}
                height={720}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-4 text-sm text-slate-500">
                Part of the company-owned equipment fleet · Head Office —{" "}
                {siteConfig.address}
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      {/* ── 3. Mission & Vision ────────────────────────────────────────── */}
      <section
        aria-labelledby="mission-vision-heading"
        className="bg-slate-50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Visually-hidden heading keeps the landmark labelled for AT. */}
          <h2 id="mission-vision-heading" className="sr-only">
            Mission and Vision
          </h2>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Mission — wording supplied in the brand brief. */}
            <FadeIn>
              <article className="h-full rounded-2xl border-t-4 border-accent-500 bg-white p-10 shadow-sm">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-950 text-accent-400">
                  <Target size={28} strokeWidth={1.8} aria-hidden />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-brand-950">
                  Our Mission
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">
                  To deliver sustainable, high-quality infrastructure and
                  engineering solutions that drive economic growth and
                  community development across Nigeria.
                </p>
              </article>
            </FadeIn>

            {/* Vision — drafted for the new brand. TODO: confirm with client. */}
            <FadeIn delay={0.15}>
              <article className="h-full rounded-2xl border-t-4 border-accent-500 bg-white p-10 shadow-sm">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-950 text-accent-400">
                  <Eye size={28} strokeWidth={1.8} aria-hidden />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-brand-950">
                  Our Vision
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">
                  To be Nigeria’s most trusted infrastructure partner — the
                  first choice for governments and private clients who demand
                  precision, safety and lasting value.
                </p>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 4. Core Values ─────────────────────────────────────────────── */}
      <section aria-labelledby="values-heading" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="How We Work"
              id="values-heading"
              title="The Values Behind Every Project"
              description="Four principles govern every site we mobilise and every contract we sign."
              align="center"
            />
          </FadeIn>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {coreValues.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.1}>
                <article className="h-full rounded-2xl border border-slate-200 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="grid h-13 w-13 place-items-center rounded-xl bg-brand-950 p-3 text-accent-400">
                    <value.icon size={26} strokeWidth={1.8} aria-hidden />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-brand-950">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. HSE Commitment band ─────────────────────────────────────── */}
      <section
        aria-labelledby="hse-heading"
        className="relative overflow-hidden bg-brand-950 py-24"
      >
        <div aria-hidden className="absolute inset-0 bg-blueprint-grid" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Health, Safety & Environment"
              id="hse-heading"
              title="Safety Is Non-Negotiable"
              description="Our HSE programme is not paperwork — it is how work gets planned, briefed and executed on every site, every day."
              dark
            />
          </FadeIn>

          <FadeIn delay={0.15}>
            <ul className="space-y-5">
              {hsePractices.map((practice) => (
                <li key={practice} className="flex items-start gap-4">
                  <ShieldCheck
                    size={24}
                    className="mt-0.5 shrink-0 text-accent-400"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-slate-200">
                    {practice}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* ── 6. Closing CTA ─────────────────────────────────────────────── */}
      <CtaBanner />
    </>
  );
}
