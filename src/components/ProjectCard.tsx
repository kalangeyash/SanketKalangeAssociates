"use client";

import Link from "next/link";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Index in the grid — drives the entrance stagger by column. */
  index?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Disable the built-in scroll entrance (when a parent animates the card). */
  animateOnView?: boolean;
}

export default function ProjectCard({
  project,
  index = 0,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  animateOnView = true,
}: ProjectCardProps) {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
    skip: !animateOnView,
  });
  const delay = (index % 3) * 120;

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      data-cursor="view"
      aria-label={`${project.title} — ${project.category}, ${project.location} ${project.year}`}
      className={cn(
        "group relative block overflow-hidden bg-void-lifted",
        animateOnView && "transition-[opacity,transform] duration-1000 ease-out-expo",
        animateOnView && (inView ? "translate-y-0 opacity-100" : "translate-y-[60px] opacity-0"),
        className,
      )}
      style={animateOnView ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <Image
        src={project.coverImage}
        alt={`${project.title} — ${project.subtitle.toLowerCase()}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover grayscale transition-[filter,transform] duration-[600ms] ease-smooth group-hover:scale-[1.04] group-hover:grayscale-0"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 55%)" }}
        aria-hidden="true"
      />
      <span className="border-trace" aria-hidden="true" />

      <span className="absolute left-0 top-0 p-5 font-mono text-2xs tracking-[0.18em] text-mist">
        {project.id}
      </span>
      <span className="absolute right-0 top-0 m-4 bg-void/60 px-3 py-2 font-body text-xs text-stone-dim backdrop-blur-sm">
        {project.category}
      </span>

      <span className="absolute bottom-0 left-0 p-6">
        <span className="block font-display text-3xl font-normal leading-tight text-stone">
          {project.title}
        </span>
        <span className="mt-2 block font-mono text-2xs tracking-[0.18em] text-mist">
          {project.location.toUpperCase()} — {project.year}
        </span>
      </span>
    </Link>
  );
}
