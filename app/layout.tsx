import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/shared/Preloader";
import GrainOverlay from "@/components/shared/GrainOverlay";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { siteConfig } from "@/lib/site";

/*
 * Brand typeface. Inter is a neutral, highly-legible grotesque that reads
 * "modern institutional" — ideal for a B2B/B2G engineering firm.
 * Exposed as a CSS variable and consumed by `--font-sans` in globals.css.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Site-wide SEO defaults. Individual pages override `title` via the template. */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url), // TODO: swap for the live domain
  title: {
    default: `${siteConfig.name} | Civil Engineering & Infrastructure`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "civil engineering Nigeria",
    "road construction Nigeria",
    "bridge construction Nigeria",
    "dam rehabilitation",
    "construction company Abuja",
    "GAS Contracting Company Limited",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

/**
 * Root layout — wraps every route with the fixed Navbar and the Footer,
 * plus the site-wide "premium feel" layer:
 *
 *   <Preloader />    branded curtain on first load
 *   <SmoothScroll /> Lenis inertial scrolling (renders nothing)
 *   <GrainOverlay /> animated film-grain texture over everything
 *
 * NOTE: no `scroll-smooth` on <html> — Lenis owns scroll animation and
 * CSS smooth-scrolling would fight it (Lenis also animates #anchors).
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} bg-white font-sans text-slate-700 antialiased`}
      >
        <Preloader />
        <SmoothScroll />
        <Navbar />
        {/* Each page renders its own semantic <section> blocks inside main. */}
        <main>{children}</main>
        <Footer />
        <GrainOverlay />
      </body>
    </html>
  );
}
