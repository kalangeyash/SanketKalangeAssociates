import ProjectCard from "@/components/ProjectCard";
import SectionLabel from "@/components/SectionLabel";
import Button from "@/components/Button";
import { projects } from "@/lib/projects";

/**
 * Asymmetric 3-column plan grid. grid-area = row-start / col-start /
 * row-end / col-end, per the drawing in the brief. The 2px gap is the grid.
 */
const GRID_AREAS = [
  "lg:[grid-area:1/1/3/2]", // 1 — portrait, col 1, rows 1–2
  "lg:[grid-area:1/2/2/4]", // 2 — landscape, cols 2–3, row 1
  "lg:[grid-area:2/2/3/3]", // 3 — square, col 2, row 2
  "lg:[grid-area:2/3/3/4]", // 4 — portrait, col 3, row 2
  "lg:[grid-area:3/1/4/3]", // 5 — landscape, cols 1–2, row 3
  "lg:[grid-area:3/3/5/4]", // 6 — portrait, col 3, rows 3–4
  "lg:[grid-area:4/1/5/2]", // 7 — landscape, col 1, row 4
  "lg:[grid-area:4/2/5/3]", // 8 — square, col 2, row 4
];

const SIZES = [
  "(max-width: 1024px) 100vw, 33vw",
  "(max-width: 1024px) 100vw, 66vw",
  "(max-width: 1024px) 100vw, 33vw",
  "(max-width: 1024px) 100vw, 33vw",
  "(max-width: 1024px) 100vw, 66vw",
  "(max-width: 1024px) 100vw, 33vw",
  "(max-width: 1024px) 100vw, 33vw",
  "(max-width: 1024px) 100vw, 33vw",
];

export default function SelectedWorks() {
  return (
    <section className="relative bg-void py-30" aria-labelledby="works-heading">
      <div className="mx-auto max-w-[1800px] px-6 lg:px-12">
        <SectionLabel>Selected Works — 2019–2024</SectionLabel>
        <h2 id="works-heading" className="mb-16 text-5xl max-lg:text-3xl">
          <span className="block font-display font-light italic text-stone">Eight projects.</span>
          <span className="block font-display font-semibold text-limestone">
            Eight different answers.
          </span>
        </h2>

        <div className="grid grid-cols-1 gap-[2px] md:grid-cols-2 lg:grid-cols-3 lg:[grid-auto-rows:22rem]">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              priority={i < 2}
              sizes={SIZES[i]}
              className={`min-h-[24rem] max-lg:aspect-[4/5] max-lg:min-h-0 md:max-lg:aspect-[4/3] ${GRID_AREAS[i]}`}
            />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Button href="/projects" variant="outline">
            View all work <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
