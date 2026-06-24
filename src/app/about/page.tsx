import type { Metadata } from "next";
import Image from "next/image";
import SectionLabel from "@/components/SectionLabel";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sanket Kalange & Associates is a Pune architecture practice founded in 2012, fusing Sthapatya Vidya — the ancient Indian science of building — with rigorous contemporary practice.",
};

const EDUCATION = [
  ["2005", "B.Arch, Sir J.J. College of Architecture, Mumbai"],
  ["2008", "M.Arch, AA School of Architecture, London"],
  ["2010", "SOM Foundation Fellowship, Chicago"],
  ["2012", "Founded Sanket Kalange & Associates, Pune"],
];

const TEAM = [
  { name: "Meera Joshi", role: "Associate Director", img: "meera-joshi" },
  { name: "Arjun Patwardhan", role: "Senior Architect", img: "arjun-patwardhan" },
  { name: "Devika Rao", role: "Design Lead, Interiors", img: "devika-rao" },
  { name: "Rohan Kulkarni", role: "Technical Director", img: "rohan-kulkarni" },
  { name: "Ishita Shah", role: "Architect", img: "ishita-shah" },
  { name: "Kabir Menon", role: "Landscape Lead", img: "kabir-menon" },
];

const AWARDS = [
  ["2024", "RIBA International Award, Shortlisted"],
  ["2023", "Architectural Digest India — Best Residential Design"],
  ["2022", "Dezeen Awards, Longlist — Adaptive Reuse"],
  ["2021", "Indian Architecture Awards — Young Practice of the Year"],
  ["2019", "domus India — Emerging Studio"],
];

export default function AboutPage() {
  return (
    <>
      <header className="flex min-h-[70vh] items-end px-6 pb-22 pt-36 lg:px-12">
        <div className="mx-auto w-full max-w-[1800px]">
          <SectionLabel>The Studio</SectionLabel>
          <h1 className="max-w-6xl font-display text-7xl font-light italic leading-[1.02] text-stone max-lg:text-4xl">
            We believe architecture is the slowest art form.
          </h1>
        </div>
      </header>

      {/* Principal */}
      <section className="border-t border-rule py-30" aria-labelledby="principal-heading">
        <div className="mx-auto grid max-w-[1800px] gap-16 px-6 lg:grid-cols-2 lg:px-12">
          <div className="group relative aspect-[4/5] max-w-xl overflow-hidden">
            <Image
              src="/images/team/sanket-kalange.svg"
              alt="Sanket Kalange, Principal Architect, in the Pune studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale transition-[filter] duration-700 ease-smooth group-hover:grayscale-0"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionLabel>Principal</SectionLabel>
            <h2 id="principal-heading" className="font-display text-3xl font-normal text-stone">
              Sanket Kalange
            </h2>
            <p className="mt-8 max-w-xl font-body text-base font-light leading-loose text-stone-dim">
              Sanket founded the practice in 2012 with a conviction that Indian architecture did
              not need to choose between its five-thousand-year-old science of building and the
              rigour of contemporary practice. Trained in Mumbai and London, he returned to Pune
              to build a studio where every project begins on the land, in conversation, and on
              foot — and where a drawing is a promise, not a suggestion.
            </p>
            <blockquote className="mt-8 max-w-xl border-l border-limestone pl-6 font-display text-lg font-light italic text-stone">
              &ldquo;A building should make its inhabitant more themselves, not more like the
              architect.&rdquo;
            </blockquote>
            <dl className="mt-12 space-y-3">
              {EDUCATION.map(([year, line]) => (
                <div key={year} className="flex gap-6 font-mono text-xs text-stone-dim">
                  <dt className="shrink-0 text-limestone">{year}</dt>
                  <dd>— {line}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-rule bg-void-lifted py-30" aria-labelledby="team-heading">
        <div className="mx-auto max-w-[1800px] px-6 lg:px-12">
          <SectionLabel>The Team</SectionLabel>
          <h2 id="team-heading" className="mb-16 font-display text-3xl font-light italic text-stone">
            Eleven people. One drawing standard.
          </h2>
          <div className="grid grid-cols-1 gap-x-[2px] gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={`/images/team/${member.img}.svg`}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover grayscale transition-[filter] duration-700 ease-smooth group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-5 font-body text-base font-medium text-stone">{member.name}</h3>
                <p className="mt-1 font-mono text-2xs tracking-[0.18em] text-limestone">
                  {member.role.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="border-t border-rule py-30" aria-labelledby="awards-heading">
        <div className="mx-auto max-w-4xl px-6">
          <SectionLabel>Recognition</SectionLabel>
          <h2 id="awards-heading" className="mb-16 font-display text-3xl font-light italic text-stone">
            Noticed, occasionally.
          </h2>
          <ol className="relative border-l border-rule">
            {AWARDS.map(([year, award]) => (
              <li key={award} className="relative flex flex-col gap-2 py-8 pl-10 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
                <span
                  className="absolute -left-[2.5px] top-[2.6rem] h-[5px] w-[5px] bg-limestone"
                  aria-hidden="true"
                />
                <span className="font-display text-2xl font-normal leading-snug text-stone">
                  {award}
                </span>
                <span className="shrink-0 font-mono text-2xs tracking-[0.18em] text-mist">
                  {year}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-20 flex justify-center">
            <Button href="/contact" variant="outline">
              Work with us <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
