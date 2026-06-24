import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import SelectedWorks from "@/components/home/SelectedWorks";
import Philosophy from "@/components/home/Philosophy";
import Stats from "@/components/home/Stats";
import Process from "@/components/home/Process";
import Testimonial from "@/components/home/Testimonial";
import Press from "@/components/home/Press";
import CtaBanner from "@/components/home/CtaBanner";

const DISCIPLINES = [
  "— RESIDENTIAL",
  "— COMMERCIAL",
  "— INSTITUTIONAL",
  "— ADAPTIVE REUSE",
  "— INTERIORS",
  "— LANDSCAPE",
  "— URBAN PLANNING",
  "— HOSPITALITY",
];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={DISCIPLINES}
        className="h-14 items-center border-y border-rule bg-void-lifted"
        itemClassName="font-mono text-xs tracking-[0.18em] text-limestone"
      />
      <SelectedWorks />
      <Philosophy />
      <Stats />
      <Process />
      <Testimonial />
      <Press />
      <CtaBanner />
    </>
  );
}
