"use client";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO COMPONENT & DATA — real executed projects
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every entry in `portfolioProjects` is a REAL project from the official
 *  company profile ("4 - Major Construction Projects Executed", section b:
 *  projects executed by G.A.S. Contracting Company Ltd). Clients, years
 *  and contract values are reproduced from that schedule.
 *
 *  Images are genuine site photography extracted from the company profile.
 *  They are *representative* of each work type (roads, bridges, buildings,
 *  water works) rather than certified photos of that exact contract — swap
 *  any card's `image` if the client supplies project-specific photos.
 *
 *  Category filter buttons are DERIVED from the data, so adding or
 *  re-categorising projects updates the UI automatically.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Banknote,
  Building2,
  CalendarDays,
  Landmark,
  Layers,
  MapPin,
  Route,
  Waves,
  type LucideIcon,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════
 *  1. TYPES
 * ═══════════════════════════════════════════════════════════════════════════ */

export type ProjectCategory =
  | "Roads & Bridges"
  | "Buildings"
  | "Water Resources"
  | "Urban Infrastructure";

export type ProjectStatus = "Completed" | "Ongoing";

/** Shape of a single portfolio entry. */
export interface PortfolioProject {
  /** Unique, stable id — used as the React key. */
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Commissioning body or employer, from the executed-projects schedule. */
  client: string;
  /** Omit when the exact location is unconfirmed — the card hides the row. */
  location?: string;
  /** Display string — a year ("2023") or a range ("2022 – 2023"). */
  year: string;
  /** Contract value as displayed, e.g. "₦4.6B" (from the schedule). */
  value?: string;
  /** 1–2 sentence scope summary shown on the card (clamped to 3 lines). */
  summary: string;
  /** Path under /public — representative site photography. */
  image: string;
  /** Highlighted projects (largest / most strategic). */
  featured?: boolean;
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  2. PROJECT DATA — from the company profile's executed-projects schedule.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "tarzan-link-road",
    title: "Construction of Tarzan Link Road to 33 & Bridge Works",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Anambra State Government",
    location: "Anambra State",
    year: "2023",
    value: "₦4.6B",
    summary:
      "Major road corridor and associated bridge works — the company’s largest single engagement to date, delivered for the Anambra State Government.",
    image: "/projects/tarzan-link-road.jpg",
    featured: true,
  },
  {
    id: "nnewi-bank-road",
    title: "Reconstruction of Bank Road – St Mary’s Catholic Church Road",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Anambra State Government (JV)",
    location: "Uruagu Nnewi, Anambra State",
    year: "2023",
    value: "₦2.1B",
    summary:
      "Full reconstruction of the Bank Road – St Mary’s Catholic Church Road corridor in Uruagu Nnewi, executed as a joint venture.",
    image: "/projects/nnewi-bank-road.jpg",
  },
  {
    id: "wellcarlton-carpark",
    title: "Construction of Car Park, Wellcarlton Hotels",
    category: "Buildings",
    status: "Completed",
    client: "Wellcarlton Hotels & Apartments",
    /* location intentionally omitted — not stated in the project schedule. */
    year: "2020",
    value: "₦82M",
    summary:
      "Design and construction of dedicated parking infrastructure for the Wellcarlton Hotels and Apartments development.",
    image: "/projects/wellcarlton-carpark.jpg",
  },
  {
    id: "sebore-tola-road",
    title: "Reconstruction of Sebore–Tola–Biyeri Road (Phase I)",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Adamawa State Government",
    location: "Adamawa State",
    year: "2017",
    value: "₦1.71B",
    summary:
      "Phase I reconstruction of the Sebore–Tola–Biyeri rural road corridor, restoring all-season access for surrounding communities.",
    image: "/projects/sebore-tola-road.jpg",
  },
  {
    id: "daberan-dam",
    title: "Rehabilitation of Daberan Dam",
    category: "Water Resources",
    status: "Completed",
    client: "Katsina State Government",
    location: "Daura LGA, Katsina State",
    year: "2017",
    value: "₦248.5M",
    summary:
      "Rehabilitation of the Daberan Dam in Daura Local Government Area — restoring embankment integrity and reservoir function.",
    image: "/projects/daberan-dam.jpg",
    featured: true,
  },
  {
    id: "garki-infrastructure",
    title: "Engineering Infrastructure, Ngwa/Umudioka Street",
    category: "Urban Infrastructure",
    status: "Completed",
    client: "FCT Administration",
    location: "Garki II, Abuja FCT",
    year: "2015",
    value: "₦790M",
    summary:
      "Provision of complete engineering infrastructure — roads, drainage and services — to Ngwa/Umudioka Street in Garki II.",
    image: "/projects/garki-infrastructure.jpg",
  },
  {
    id: "efcc-office-infrastructure",
    title: "Road, Water & Electricity — EFCC Permanent Office",
    category: "Urban Infrastructure",
    status: "Completed",
    client: "FCT Administration",
    location: "Institutional Area Phase III, Abuja FCT",
    year: "2015",
    value: "₦519M",
    summary:
      "Provision of access roads, water supply and electrical infrastructure to the EFCC permanent office site in the Institutional Area of the Federal Capital City.",
    image: "/projects/efcc-office-infrastructure.jpg",
  },
  {
    id: "kudnawi-bridge",
    title: "Construction of Kudnawi Bridge",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Nasarawa State Government",
    location: "Mararaba, Nasarawa State",
    year: "2013",
    value: "₦300.6M",
    summary:
      "Construction of the Kudnawi Bridge at Mararaba — substructure, deck and approaches — for the Nasarawa State Government.",
    image: "/projects/kudnawi-bridge.jpg",
  },
  {
    id: "asaba-runway",
    title: "Runway Obstacle-Free Zone, Asaba International Airport",
    category: "Urban Infrastructure",
    status: "Completed",
    client: "Levant Construction Ltd.",
    location: "Asaba, Delta State",
    year: "2013",
    value: "₦448M",
    summary:
      "Provision of the obstacle-free zone for the runway at Asaba International Airport — large-scale earthworks executed to aviation standards.",
    image: "/projects/asaba-runway.jpg",
  },
  {
    id: "gbaregolor-road",
    title: "Gbaregolor–Ogriagbene & Ogriagbene–Torugbene Road",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Setraco Nigeria Ltd.",
    location: "Delta State",
    year: "2013",
    value: "₦254.3M",
    summary:
      "Road construction through riverine terrain connecting Gbaregolor, Ogriagbene and Torugbene communities in Delta State.",
    image: "/projects/gbaregolor-road.jpg",
  },
  {
    id: "ashaka-aboh-road",
    title: "Construction of Road at Ashaka–Aboh",
    category: "Roads & Bridges",
    status: "Completed",
    client: "Setraco Nigeria Ltd.",
    location: "Delta State",
    year: "2013",
    value: "₦105.1M",
    summary:
      "Construction of the Ashaka–Aboh road in Delta State, delivered as a specialist subcontractor to Setraco Nigeria Ltd.",
    image: "/projects/ashaka-aboh-road.jpg",
  },
  {
    id: "gwarimpa-flats",
    title: "Renovation of Three Blocks of Flats",
    category: "Buildings",
    status: "Completed",
    client: "Kano State Government",
    location: "Gwarimpa, Abuja FCT",
    year: "2012",
    value: "₦61.7M",
    summary:
      "Comprehensive renovation of three residential blocks in Gwarimpa for the Kano State Government.",
    image: "/projects/gwarimpa-flats.jpg",
  },
  {
    id: "jos-hostel",
    title: "Construction of En-Suite Student Hostel",
    category: "Buildings",
    status: "Completed",
    client: "Federal Ministry of Police Affairs",
    location: "Jos, Plateau State",
    year: "2011",
    value: "₦260M",
    summary:
      "Turnkey construction of an en-suite student hostel in Jos for the Federal Ministry of Police Affairs.",
    image: "/projects/jos-hostel.jpg",
    featured: true,
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 *  3. PRESENTATION HELPERS
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Small icon rendered beside each card’s category label. */
const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  "Roads & Bridges": Route,
  Buildings: Building2,
  "Water Resources": Waves,
  "Urban Infrastructure": Layers,
};

/** Status badge colour treatments. */
const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-500/90 text-white",
  Ongoing: "bg-accent-500 text-brand-950",
};

/**
 * Filter options are derived from the data itself, so edits to the
 * project list automatically produce the right set of filter buttons.
 */
const filterOptions: Array<ProjectCategory | "All"> = [
  "All",
  ...Array.from(new Set(portfolioProjects.map((p) => p.category))),
];

/* ═══════════════════════════════════════════════════════════════════════════
 *  4. CARD SUB-COMPONENT
 * ═══════════════════════════════════════════════════════════════════════════ */

function ProjectCard({ project }: { project: PortfolioProject }) {
  const CategoryIcon = categoryIcons[project.category];

  return (
    /*
     * motion.article + `layout` lets cards glide into their new grid
     * positions when the filter changes; initial/animate/exit handle
     * the fade of entering/leaving cards via <AnimatePresence>.
     */
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-xl"
    >
      {/* ── Media — real site photography from the company profile ────── */}
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-brand-950">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {/* Subtle bottom gradient keeps the badge legible on busy photos. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent"
        />

        {/* Status badge — top-left of the media area. */}
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* ── Card body ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent-600">
          <CategoryIcon size={14} aria-hidden />
          {project.category}
        </p>

        <h3 className="mt-2 text-lg font-bold leading-snug text-brand-950">
          {project.title}
        </h3>

        {/* Clamped so uneven summary lengths don’t break the grid rhythm. */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {project.summary}
        </p>

        {/* Meta block pinned to the card’s bottom edge. */}
        <ul className="mt-auto space-y-2 pt-5 text-sm text-slate-500">
          {project.location && (
            <li className="flex items-center gap-2">
              <MapPin size={15} className="shrink-0 text-brand-400" aria-hidden />
              {project.location}
            </li>
          )}
          <li className="flex items-center gap-2">
            <CalendarDays size={15} className="shrink-0 text-brand-400" aria-hidden />
            {project.year}
            {project.value && (
              <>
                <Banknote size={15} className="ml-3 shrink-0 text-brand-400" aria-hidden />
                {project.value}
              </>
            )}
          </li>
          <li className="flex items-center gap-2">
            <Landmark size={15} className="shrink-0 text-brand-400" aria-hidden />
            {project.client}
          </li>
        </ul>
      </div>
    </motion.article>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 *  5. PORTFOLIO GRID (default export)
 * ═══════════════════════════════════════════════════════════════════════════ */

type PortfolioProps = {
  /**
   * Optional injection point: pass a server-fetched list (e.g. from a
   * CMS) to override the local data without editing this file.
   */
  projects?: PortfolioProject[];
};

export default function Portfolio({
  projects = portfolioProjects,
}: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "All">(
    "All",
  );

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section aria-label="Project portfolio">
      {/* ── Category filter toolbar ────────────────────────────────────── */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-3"
      >
        {filterOptions.map((option) => {
          const active = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setActiveFilter(option)}
              aria-pressed={active}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-brand-950 text-white"
                  : "border border-slate-300 bg-white text-slate-600 hover:border-brand-950 hover:text-brand-950"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* ── Responsive card grid: 1 → 2 → 3 columns ────────────────────── */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>

      {/* ── Empty state ────────────────────────────────────────────────── */}
      {visibleProjects.length === 0 && (
        <p className="mt-12 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
          No projects in this category yet. Check back soon.
        </p>
      )}
    </section>
  );
}
