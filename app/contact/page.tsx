import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

import FadeIn from "@/components/motion/FadeIn";
import PageHeader from "@/components/shared/PageHeader";
import { siteConfig } from "@/lib/site";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONTACT ROUTE — /contact
 * ─────────────────────────────────────────────────────────────────────────────
 *  Destination for every "Request a Proposal" CTA across the site.
 *  Left column: verified contact channels (from lib/site.ts).
 *  Right column: enquiry form.
 *
 *  ⚠️ The form is PRESENTATIONAL ONLY — it does not submit anywhere yet.
 *  Wire it to a Next.js Server Action, an API route, or a service such
 *  as Formspree/Resend before launch (see TODO on the <form> tag).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Gas Contracting Company Limited — request a proposal or discuss your infrastructure project.",
};

/* Contact channels rendered as cards. Values come from lib/site.ts
   (sourced from the company letterhead and CAC certificate). */
type ContactChannel = {
  icon: LucideIcon;
  label: string;
  /** One or more lines; each may carry a tel:/mailto: link. */
  entries: Array<{ value: string; href?: string }>;
};

const channels: ContactChannel[] = [
  {
    icon: MapPin,
    label: "Head Office",
    entries: [{ value: siteConfig.address }],
  },
  {
    icon: Phone,
    label: "Phone",
    entries: siteConfig.phones.map((phone) => ({
      value: phone,
      href: `tel:${phone.replace(/[^+\d]/g, "")}`,
    })),
  },
  {
    icon: Mail,
    label: "Email",
    entries: [{ value: siteConfig.email, href: `mailto:${siteConfig.email}` }],
  },
  {
    icon: Clock,
    label: "Working Hours",
    entries: [{ value: "Monday – Friday, 8:00 – 17:00 WAT" }],
  },
];

/** Shared input styling — swap for shadcn/ui <Input>/<Textarea> if installed. */
const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let’s Discuss Your Project"
        description="Tell us about your infrastructure requirements and our engineering team will respond promptly."
      />

      <section aria-label="Contact details and enquiry form" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
          {/* ── Left: contact channels ───────────────────────────────── */}
          <FadeIn>
            <h2 className="text-2xl font-extrabold text-brand-950">
              Reach Us Directly
            </h2>
            <p className="mt-3 text-slate-600">
              Prefer a direct conversation? Our Abuja head office is open
              through the working week.
            </p>

            {/* Semantic <address> wrapper for all contact information. */}
            <address className="mt-10 grid gap-6 not-italic sm:grid-cols-2">
              {channels.map((channel) => (
                <div
                  key={channel.label}
                  className="rounded-2xl border border-slate-200 p-6"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-950 text-accent-400">
                    <channel.icon size={20} aria-hidden />
                  </div>
                  <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
                    {channel.label}
                  </p>
                  <div className="mt-1 space-y-1">
                    {channel.entries.map((entry) =>
                      entry.href ? (
                        <a
                          key={entry.value}
                          href={entry.href}
                          className="block font-semibold text-brand-950 transition hover:text-brand-600"
                        >
                          {entry.value}
                        </a>
                      ) : (
                        <p key={entry.value} className="font-semibold text-brand-950">
                          {entry.value}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </address>
          </FadeIn>

          {/* ── Right: enquiry form ──────────────────────────────────── */}
          <FadeIn delay={0.15}>
            {/*
              TODO: wire this form up before launch. Recommended options:
                a) Next.js Server Action  → action={submitEnquiry}
                b) API route              → onSubmit handler + fetch("/api/contact")
                c) Managed service        → Formspree / Basin action URL
            */}
            <form
              aria-label="Project enquiry form"
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10"
            >
              <h2 className="text-2xl font-extrabold text-brand-950">
                Request a Proposal
              </h2>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Amina Bello"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@organisation.gov.ng"
                    className={inputClasses}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    placeholder="Ministry, agency or company"
                    className={inputClasses}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Briefly describe the scope, location and timeline of your project…"
                    className={inputClasses}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full rounded-lg bg-accent-500 px-8 py-4 text-base font-bold text-brand-950 transition hover:bg-accent-400"
              >
                Send Enquiry
              </button>

              <p className="mt-4 text-xs text-slate-500">
                We treat all enquiries as confidential and typically respond
                within two business days.
              </p>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
