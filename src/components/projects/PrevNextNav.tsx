import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

function NavCell({
  project,
  direction,
}: {
  project: Project;
  direction: "prev" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="view"
      className={cn(
        "group relative flex flex-col justify-center overflow-hidden px-6 py-16 lg:px-12",
        isNext ? "items-end text-right" : "items-start",
      )}
    >
      {/* hover preview of the destination project */}
      <span className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-smooth group-hover:opacity-100">
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="50vw"
          className="object-cover grayscale"
          aria-hidden="true"
        />
        <span className="absolute inset-0 bg-void/75" aria-hidden="true" />
      </span>
      <span className="relative font-mono text-2xs tracking-[0.28em] text-mist">
        {isNext ? "NEXT PROJECT →" : "← PREVIOUS PROJECT"}
      </span>
      <span className="relative mt-4 font-display text-3xl font-light italic text-stone transition-colors duration-300 group-hover:text-limestone max-lg:text-2xl">
        {project.title}
      </span>
      <span className="relative mt-2 font-mono text-2xs tracking-[0.18em] text-mist">
        {project.location.toUpperCase()} — {project.year}
      </span>
    </Link>
  );
}

export default function PrevNextNav({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav
      className="grid border-t border-rule md:grid-cols-2 md:divide-x md:divide-rule max-md:divide-y max-md:divide-rule"
      aria-label="Adjacent projects"
    >
      <NavCell project={prev} direction="prev" />
      <NavCell project={next} direction="next" />
    </nav>
  );
}
