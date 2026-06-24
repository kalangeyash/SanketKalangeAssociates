import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CaseStudyHero from "@/components/projects/CaseStudyHero";
import MaterialsPalette from "@/components/projects/MaterialsPalette";
import PrevNextNav from "@/components/projects/PrevNextNav";
import SectionLabel from "@/components/SectionLabel";
import { adjacentProjects, getProject, projects } from "@/lib/projects";

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.location}`,
    description: `${project.subtitle}. ${project.category}, ${project.area}, ${project.location} ${project.year}. ${project.challenge}`,
    openGraph: { images: [project.coverImage] },
  };
}

export default function CaseStudyPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const { prev, next } = adjacentProjects(project.slug);

  const meta = [
    ["Area", project.area],
    ["Duration", project.duration],
    ["Year", project.year],
    ["Category", project.category],
  ];

  return (
    <article>
      <CaseStudyHero project={project} />

      {/* Metadata strip */}
      <div className="border-b border-rule bg-void-lifted">
        <dl className="mx-auto grid max-w-[1800px] grid-cols-2 gap-y-6 px-6 py-8 md:grid-cols-4 lg:px-12">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-2xs uppercase tracking-[0.28em] text-mist">{label}</dt>
              <dd className="mt-2 font-mono text-xs tracking-[0.1em] text-stone">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto max-w-[1800px] px-6 lg:px-12">
        {/* The challenge */}
        <section className="grid gap-10 py-26 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>The Challenge</SectionLabel>
          </div>
          <p className="font-display text-xl font-light italic leading-relaxed text-stone lg:col-span-7">
            {project.challenge}
          </p>
        </section>

        <div className="relative aspect-[21/10] w-full overflow-hidden">
          <Image
            src={project.images[0]}
            alt={`${project.title} — exterior view`}
            fill
            sizes="(max-width: 1800px) 100vw, 1800px"
            className="object-cover"
          />
        </div>

        {/* The response */}
        <section className="grid gap-10 py-26 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Our Response</SectionLabel>
            <p className="mt-10 font-mono text-2xs leading-loose tracking-[0.14em] text-mist">
              TEAM
              <br />
              {project.team.map((t) => (
                <span key={t} className="block text-stone-dim">
                  {t.toUpperCase()}
                </span>
              ))}
            </p>
          </div>
          <p className="font-body text-base font-light leading-loose text-stone-dim lg:col-span-7">
            {project.response}
          </p>
        </section>

        <div className="grid gap-[2px] md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={project.images[1]}
              alt={`${project.title} — interior detail`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={project.images[2]}
              alt={`${project.title} — material detail`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* The result */}
        <section className="grid gap-10 py-26 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>The Result</SectionLabel>
          </div>
          <div className="lg:col-span-7">
            <p className="font-display text-xl font-light italic leading-relaxed text-stone">
              {project.result}
            </p>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Project tags">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-rule px-3 py-1.5 font-mono text-2xs tracking-[0.14em] text-mist"
                >
                  {tag.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="relative aspect-[21/10] w-full overflow-hidden">
          <Image
            src={project.images[3]}
            alt={`${project.title} — dusk view`}
            fill
            sizes="(max-width: 1800px) 100vw, 1800px"
            className="object-cover"
          />
        </div>

        <section className="py-26">
          <MaterialsPalette materials={project.materials} />
        </section>
      </div>

      <PrevNextNav prev={prev} next={next} />
    </article>
  );
}
