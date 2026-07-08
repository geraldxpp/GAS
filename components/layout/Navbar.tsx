"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  <Navbar /> — fixed site header
 * ─────────────────────────────────────────────────────────────────────────────
 *  Behaviour:
 *    - Transparent while resting on top of a page’s dark hero banner.
 *    - Gains a solid navy background + blur once the user scrolls,
 *      so links stay legible over light page content.
 *    - Fully responsive: desktop link row ≥ lg, hamburger panel below.
 *    - Mobile menu auto-closes on route change.
 *
 *  TODO: replace the icon + wordmark block with the final logo asset
 *        (e.g. <Image src="/logo.svg" …/>) once brand design is signed off.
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

  /* Solidify the header as soon as the page is scrolled. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); // handle pages restored mid-scroll
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile panel whenever navigation occurs. */
  useEffect(() => setMobileOpen(false), [pathname]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-white/10 bg-brand-950/95 shadow-lg backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* ── Logo ────────────────────────────────────────────────────────
            The official GAS wordmark (extracted from the company profile)
            is blue-on-white, so it sits in a white chip for guaranteed
            contrast against the navy header. */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} — home`}
          className="flex items-center"
        >
          <span className="rounded-lg bg-white px-3 py-1.5 shadow-sm">
            <Image
              src="/brand/logo.png"
              alt={siteConfig.name}
              width={521}
              height={185}
              priority
              className="h-8 w-auto"
            />
          </span>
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
                        ? "text-accent-400"
                        : "text-slate-200 hover:text-white"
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
            className="inline-flex rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-bold text-brand-950 transition hover:bg-accent-400"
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
          className="text-white lg:hidden"
        >
          {mobileOpen ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </div>

      {/* ── Mobile panel ─────────────────────────────────────────────── */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Primary mobile"
          className="border-t border-white/10 bg-brand-950/95 backdrop-blur lg:hidden"
        >
          <ul className="space-y-1 px-6 py-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`block rounded-lg px-4 py-3 text-base font-semibold transition ${
                    pathname === link.href
                      ? "bg-white/5 text-accent-400"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/contact"
                className="block rounded-lg bg-accent-500 px-4 py-3 text-center text-base font-bold text-brand-950 transition hover:bg-accent-400"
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
