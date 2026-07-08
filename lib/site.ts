/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Single source of truth for company identity and navigation.
 *  All details below are taken from official company documents:
 *    - Company name & RC number: CAC Certificate of Incorporation (RC 688521,
 *      incorporated 23 April 2007).
 *    - Registered address: Corporate Affairs certificate (per client).
 *    - Phones / email / web: company letterhead & profile document.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Gas Contracting Company Limited",
  shortName: "GAS Contracting",
  tagline: "Engineering Design & Construction — Roads, Bridges, Dams & Buildings",
  description:
    "Gas Contracting Company Limited is an Abuja-based engineering design and construction company (RC 688521, est. 2007) delivering roads, bridges, dams, buildings and urban infrastructure for federal, state and private sector clients across Nigeria.",

  /* Registered head office (per Corporate Affairs certificate). */
  address: "No. 56 Essence Plaza, Lusaka Street, Wuse Zone 6, Abuja, Nigeria",

  /* Contact channels (from company letterhead). */
  phones: ["+234 706 222 2264", "+234 705 222 2292", "+234 812 222 2294"],
  email: "info@gascontracting.biz",
  url: "https://www.gascontracting.biz",

  rcNumber: "RC 688521",
  incorporated: 2007,
} as const;

/** Primary phone — used where only one number fits. */
export const primaryPhone = siteConfig.phones[0];

/** Primary navigation — shared by Navbar (desktop + mobile) and Footer. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
