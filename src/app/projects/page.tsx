import type { Metadata } from "next";
import SectionLabel from "@/components/SectionLabel";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected residential, commercial, cultural, interior and adaptive reuse projects by Sanket Kalange & Associates across India, 2019–2024.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="flex h-[50vh] flex-col justify-end px-6 pb-16 pt-36 lg:px-12">
        <div className="mx-auto w-full max-w-[1800px]">
          <SectionLabel>The Archive — 2019–2024</SectionLabel>
          <h1 className="font-display text-7xl font-light italic text-stone">Work.</h1>
        </div>
      </header>
      <ProjectsGrid />
    </>
  );
}
