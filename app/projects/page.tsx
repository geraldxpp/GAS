import type { Metadata } from "next";

import PageHeader from "@/components/shared/PageHeader";
import Portfolio from "@/components/Portfolio";
import CtaBanner from "@/components/shared/CtaBanner";

/**
 * PROJECTS ROUTE — /projects
 * Thin route wrapper around the <Portfolio /> grid (Task C deliverable).
 * The grid, its TypeScript interface and the mock data all live in
 * components/Portfolio.tsx — swap the real project list in there.
 */
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Executed road, bridge, dam, building and urban infrastructure projects delivered by Gas Contracting Company Limited across Nigeria since 2007.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Portfolio"
        title="Proven Delivery Across Nigeria"
        description="Over ₦11 billion in executed road, bridge, dam, building and urban infrastructure contracts for federal, state and private sector clients since 2007. Filter by category to explore our track record."
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Portfolio />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
