"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn, prefersReducedMotion } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    num: "01",
    title: "Discover",
    body: "We walk the site before we draw a line. Soil, sun paths, neighbours, the sound of the street at 7am. Then we listen to you — for as long as it takes.",
  },
  {
    num: "02",
    title: "Imagine",
    body: "We sketch. We model. We walk through it in our minds a hundred times before it exists on paper.",
  },
  {
    num: "03",
    title: "Document",
    body: "Every drawing we produce is a legal, buildable, construction-ready document. Not a mood board.",
  },
  {
    num: "04",
    title: "Build",
    body: "We stay on site. Every week. Until the last coat of plaster. Because the gap between drawing and building is where architecture lives.",
  },
  {
    num: "05",
    title: "Inhabit",
    body: "The project is not finished when the client moves in. We revisit every project at 6 months and 2 years. We take notes. We get better.",
  },
];

/** Abstract site plan being drawn — illustration for the Discover panel. */
function SitePlanSketch() {
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full max-w-sm" fill="none" aria-hidden="true">
      <rect x="24" y="28" width="200" height="150" stroke="var(--limestone)" strokeWidth="0.8" opacity="0.5" />
      <rect x="52" y="56" width="90" height="70" stroke="var(--limestone)" strokeWidth="0.8" opacity="0.8" />
      <rect x="160" y="90" width="44" height="60" stroke="var(--stone-dim)" strokeWidth="0.6" opacity="0.5" strokeDasharray="4 3" />
      <circle cx="250" cy="60" r="26" stroke="var(--limestone)" strokeWidth="0.6" opacity="0.6" />
      <path d="M250 34 v-12 M250 86 v12 M224 60 h-12 M276 60 h12" stroke="var(--limestone)" strokeWidth="0.6" opacity="0.6" />
      <path d="M24 206 H 296" stroke="var(--mist)" strokeWidth="0.6" opacity="0.7" strokeDasharray="2 4" />
      <path d="M52 126 L 142 56" stroke="var(--stone-dim)" strokeWidth="0.5" opacity="0.4" />
      <text x="30" y="200" fill="var(--mist)" fontSize="8" fontFamily="monospace" opacity="0.8">ROAD — 12M WIDE</text>
      <text x="56" y="50" fill="var(--limestone)" fontSize="8" fontFamily="monospace" opacity="0.8">PLOT 27</text>
    </svg>
  );
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  // Horizontal pinned mode only on desktop, with motion allowed.
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      setHorizontal(true);
      let tween: gsap.core.Tween | undefined;
      // Defer one frame so the horizontal layout classes apply before measuring.
      const raf = requestAnimationFrame(() => {
        tween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=500%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (counterRef.current) {
                const i = Math.min(5, Math.max(1, Math.ceil(self.progress * 5.0001)));
                counterRef.current.textContent = `0${i} / 05`;
              }
            },
          },
        });
        ScrollTrigger.refresh();
      });
      return () => {
        cancelAnimationFrame(raf);
        tween?.scrollTrigger?.kill();
        tween?.kill();
        setHorizontal(false);
      };
    });

    return () => mm.revert();
  }, []);

  const panelClass = horizontal
    ? "relative flex h-screen w-screen shrink-0 items-center"
    : "relative flex min-h-[80vh] w-full items-center";

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-void"
      aria-labelledby="process-heading"
    >
      <div ref={trackRef} className={cn("flex", horizontal ? "h-screen w-max flex-row" : "flex-col")}>
        {/* Panel 0 — label */}
        <div
          className={cn(
            "flex shrink-0 flex-col justify-center px-6 lg:px-12",
            horizontal ? "h-screen w-screen" : "min-h-[60vh] w-full pt-22",
          )}
        >
          <p className="mb-6 font-mono text-2xs uppercase tracking-[0.28em] text-limestone">
            How We Work
          </p>
          <h2
            id="process-heading"
            className="max-w-3xl font-display text-5xl font-light italic text-stone max-lg:text-3xl"
          >
            A process built on listening.
          </h2>
          {horizontal && (
            <p className="mt-10 font-mono text-2xs tracking-[0.18em] text-mist">SCROLL →</p>
          )}
        </div>

        {STEPS.map((step) => (
          <article key={step.num} className={cn(panelClass, "px-6 lg:px-24")}>
            <span
              className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 select-none font-display text-[34vw] font-light leading-none text-limestone opacity-15 lg:text-[15vw]"
              aria-hidden="true"
            >
              {step.num}
            </span>
            <div className="relative z-card grid w-full items-center gap-14 lg:grid-cols-2">
              <div className="lg:pl-36">
                <p className="font-mono text-2xs tracking-[0.28em] text-mist">PHASE {step.num}</p>
                <h3 className="mt-4 font-display text-4xl font-semibold text-stone max-lg:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-6 max-w-xs font-body text-base font-light leading-relaxed text-stone-dim">
                  {step.body}
                </p>
              </div>
              {step.num === "01" && (
                <div className="hidden justify-center lg:flex">
                  <SitePlanSketch />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {horizontal && (
        <div className="absolute inset-x-0 bottom-0 z-card flex items-center gap-6 px-6 pb-8 lg:px-12">
          <span ref={counterRef} className="font-mono text-2xs tracking-[0.18em] text-mist">
            01 / 05
          </span>
          <div className="relative h-px flex-1 bg-rule">
            <div
              ref={barRef}
              className="absolute inset-0 origin-left bg-limestone"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
