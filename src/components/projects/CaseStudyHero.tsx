"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CaseStudyHero({ project }: { project: Project }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-parallax]", {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative h-screen overflow-hidden">
      <div data-parallax className="absolute inset-x-0 top-0 h-[125%]">
        <Image
          src={project.coverImage}
          alt={`${project.title} — ${project.subtitle.toLowerCase()}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.2) 50%, rgba(8,8,8,0.45) 100%)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 lg:px-12">
        <div className="mx-auto max-w-[1800px]">
          <p className="mb-4 font-mono text-2xs tracking-[0.28em] text-limestone">
            {project.id} — {project.category.toUpperCase()}
          </p>
          <h1 className="max-w-5xl font-display text-6xl font-semibold leading-none text-stone">
            {project.title}
          </h1>
          <p className="mt-5 font-mono text-2xs tracking-[0.18em] text-stone-dim">
            {project.location.toUpperCase()} — {project.year} — {project.subtitle.toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
}
