"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { categories, projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const ASPECTS = [
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/3]",
];

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-[1800px] px-6 pb-30 lg:px-12">
      {/* Filter pills — sliding active indicator */}
      <div className="mb-14 flex flex-wrap gap-1 border-y border-rule py-3">
        {categories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className="relative px-5 py-2.5 font-body text-xs uppercase tracking-wider"
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-limestone"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span
                className={cn(
                  "relative z-10 transition-colors duration-300",
                  active ? "text-void" : "text-stone-dim hover:text-stone",
                )}
              >
                {cat}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="masonry">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              }}
              exit={{ opacity: 0, y: 16, transition: { duration: 0.25 } }}
            >
              <ProjectCard
                project={project}
                index={i}
                animateOnView={false}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={ASPECTS[i % ASPECTS.length]}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-10 font-mono text-2xs tracking-[0.18em] text-mist" aria-live="polite">
        {filtered.length} PROJECT{filtered.length === 1 ? "" : "S"} —{" "}
        {filter.toUpperCase()}
      </p>
    </div>
  );
}
