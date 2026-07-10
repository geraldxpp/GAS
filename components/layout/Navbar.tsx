"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Navbar /> — fixed site header
 * ─────────────────────────────────────────────────────────────────────────────
 *  Behaviour:
 *    - Solid WHITE at all times: the official GAS wordmark is a
 *      blue-on-white rectangle, so a white bar makes its background
 *      invisible — the logo reads as a clean cutout.
 *    - Gains a stronger shadow once the page is scrolled, so the bar
 *      visibly "lifts" off the content.
 *    - Fully responsive: desktop link row ≥ lg, hamburger panel below.
 *    - Mobile menu auto-closes on route change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navLinks, siteConfig } from "@/lib/site";
import Magnetic from "@/components/motion/Magnetic";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  /* Lift the header with a shadow as soon as the page is scrolled. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); // handle pages restored mid-scroll
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile panel whenever navigation occurs. */
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled || mobileOpen
          ? "shadow-lg shadow-brand-950/5"
          : "border-b border-slate-100"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* ── Logo ────────────────────────────────────────────────────────
            White-on-white: the wordmark's rectangular background merges
            into the bar, so no chip or border is needed. */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} — home`}
          className="flex items-center"
        >
          <Image
            src="/brand/logo.png"
            alt={siteConfig.name}
            width={521}
            height={185}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* ── Desktop navigation ─────────────────────────────────────── */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm font-semibold transition-colors ${
                      active
                        ? "text-accent-600"
                        : "text-slate-600 hover:text-brand-950"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── Desktop CTA — magnetic hover (swap the inner link for a
            shadcn/ui <Button> if installed) ─────────────────────────── */}
        <Magnetic className="hidden lg:inline-block" strength={0.25}>
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-accent-600"
          >
            Request a Proposal
          </Link>
        </Magnetic>

        {/* ── Mobile menu toggle ─────────────────────────────────────── */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="text-brand-950 lg:hidden"
        >
          {mobileOpen ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </div>

      {/* ── Mobile panel ─────────────────────────────────────────────── */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Primary mobile"
          className="border-t border-slate-100 bg-white lg:hidden"
        >
          <ul className="space-y-1 px-6 py-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`block rounded-lg px-4 py-3 text-base font-semibold transition ${
                    pathname === link.href
                      ? "bg-accent-500/10 text-accent-600"
                      : "text-slate-700 hover:bg-slate-50 hover:text-brand-950"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/contact"
                className="block rounded-lg bg-accent-500 px-4 py-3 text-center text-base font-bold text-white transition hover:bg-accent-600"
              >
                Request a Proposal
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
