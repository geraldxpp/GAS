import type { Metadata } from "next";
import About from "@/components/About";

/**
 * ABOUT US ROUTE — /about
 * Thin route wrapper: all page content lives in components/About.tsx
 * (Task B deliverable), keeping the component reusable and testable.
 */
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gas Contracting Company Limited — our mission, vision and commitment to precision engineering, integrity and safety since 2007.",
};

export default function AboutPage() {
  return <About />;
}
