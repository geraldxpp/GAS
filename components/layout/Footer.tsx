import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

import { navLinks, siteConfig } from "@/lib/site";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Footer /> — global site footer
 * ─────────────────────────────────────────────────────────────────────────────
 *  Four-column layout on desktop, stacked on mobile:
 *    1. Brand block + mission one-liner
 *    2. Quick navigation links
 *    3. Core services (plain text — mirrors the Services grid)
 *    4. Contact details (semantic <address>)
 *
 *  Contact details are pulled from lib/site.ts — update them there.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* ── 1. Brand ─────────────────────────────────────────────────── */}
        <div>
          {/* Official wordmark on a white chip for contrast on navy. */}
          <span className="inline-block rounded-lg bg-white px-3 py-2">
            <Image
              src="/brand/logo.png"
              alt={siteConfig.name}
              width={521}
              height={185}
              className="h-9 w-auto"
            />
          </span>
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            An Abuja-based engineering design and construction company —
            delivering roads, bridges, dams, buildings and urban
            infrastructure across Nigeria since 2007.
          </p>
          {/* TODO: add social media icon links here when accounts exist. */}
        </div>

        {/* ── 2. Quick links ───────────────────────────────────────────── */}
        <nav aria-label="Footer">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-accent-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── 3. Services summary ──────────────────────────────────────── */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Core Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li>Civil Engineering &amp; Heavy Construction</li>
            <li>Water Resources Infrastructure</li>
            <li>Project Management &amp; Consultancy</li>
            <li>Procurement &amp; Logistics</li>
          </ul>
        </div>

        {/* ── 4. Contact ───────────────────────────────────────────────── */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">
            Head Office
          </h3>
          {/* <address> is the semantically correct wrapper for contact info. */}
          <address className="mt-5 space-y-4 text-sm not-italic text-slate-400">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent-400" aria-hidden />
              {siteConfig.address}
            </p>
            {/* All three official lines from the company letterhead. */}
            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-accent-400" aria-hidden />
              <ul className="space-y-1">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="transition hover:text-accent-400"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-accent-400" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="transition hover:text-accent-400">
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      {/* ── Legal bar ──────────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          {/* TODO: replace with the company’s real CAC registration number. */}
          <p>{siteConfig.rcNumber}</p>
        </div>
      </div>
    </footer>
  );
}
