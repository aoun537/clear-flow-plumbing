"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, SlidersHorizontal, CheckCircle2 } from "lucide-react";
import { projects } from "@/config/content";
import { BeforeAfter } from "@/components/shared/BeforeAfter";
import type { Project } from "@/types";

const filters = ["All", "Residential", "Commercial", "Emergency"] as const;

const categoryLabel: Record<Project["category"], string> = {
  residential: "Residential",
  commercial: "Commercial",
  emergency: "Emergency",
};

/** "2026-04-15" -> "Apr 2026" */
function formatMonth(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

/**
 * Card caption. The title and service always show; the detail rows expand on
 * hover using a grid-template-rows 0fr->1fr transition, which animates height
 * smoothly without needing a measured pixel value.
 *
 * `pointerEventsNone` is set for before/after cards so the reveal never
 * intercepts the drag interaction underneath it.
 */
function CardCaption({
  project,
  pointerEventsNone = false,
}: {
  project: Project;
  pointerEventsNone?: boolean;
}) {
  return (
    <div
      className={`absolute inset-x-0 bottom-0 p-4 md:p-5 ${
        pointerEventsNone ? "pointer-events-none" : ""
      }`}
    >
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand uppercase tracking-wider">
        {project.beforeImage && <SlidersHorizontal className="w-3 h-3" />}
        {project.serviceType}
      </span>

      <h3 className="text-white font-bold text-lg leading-snug mt-1">
        {project.title}
      </h3>

      {/* Hover-revealed detail. Collapsed to 0fr, expands to 1fr. */}
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-smooth group-hover:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2.5 translate-y-2 opacity-0 transition-all duration-500 delay-100 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
              <MapPin className="w-3.5 h-3.5 text-brand" />
              {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
              <Calendar className="w-3.5 h-3.5 text-brand" />
              {formatMonth(project.completionDate)}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-3 translate-y-2 opacity-0 transition-all duration-500 delay-200 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center rounded-full border border-white/25 px-2.5 py-1 text-[11px] font-medium text-white/85">
              {categoryLabel[project.category]}
            </span>
            {project.completed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/15 border border-brand/30 px-2.5 py-1 text-[11px] font-medium text-brand">
                <CheckCircle2 className="w-3 h-3" />
                Completed
              </span>
            )}
            {project.beforeImage && (
              <span className="text-[11px] text-white/50">
                Drag to compare
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter.toLowerCase());

  const getSpan = (index: number) => {
    if (index === 0) return "md:col-span-5 lg:col-span-8 md:row-span-2";
    if (index === 1) return "md:col-span-3 lg:col-span-4 md:row-span-2";
    return "md:col-span-4 lg:col-span-4";
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-fluid-h2 font-bold text-fg">Recent work</h2>
          <p className="text-lg text-fg/60 mt-4">
            Real jobs, real results. Drag the slider on before/after shots.
          </p>
        </div>

        {/* Filters */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-8"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === f
                  ? "bg-brand text-brand-foreground"
                  : "bg-white/5 text-fg/60 hover:text-fg hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isFeature = index === 0 || index === 1;
              const hasComparison = Boolean(project.beforeImage);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  className={`group relative rounded-2xl overflow-hidden ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-lift ${getSpan(index)} ${
                    isFeature
                      ? "aspect-[4/3] md:aspect-auto md:h-80"
                      : "aspect-[4/3]"
                  }`}
                >
                  {hasComparison ? (
                    <>
                      <BeforeAfter
                        beforeSrc={project.beforeImage!}
                        afterSrc={project.image}
                        alt={`${project.title}, ${project.location}`}
                        className="absolute inset-0"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <CardCaption project={project} pointerEventsNone />
                    </>
                  ) : (
                    <>
                      <Image
                        src={project.image}
                        alt={`${project.title} in ${project.location}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/95"
                      />
                      <CardCaption project={project} />
                    </>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
