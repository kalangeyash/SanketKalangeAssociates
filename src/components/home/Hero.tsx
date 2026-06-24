"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import SplitType from "split-type";
import { onPreloaderDone } from "@/lib/preloader";
import { prefersReducedMotion } from "@/lib/utils";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const splits = Array.from(root.querySelectorAll<HTMLElement>("[data-split]")).map(
      (el) => new SplitType(el, { types: "words" }),
    );
    const words = root.querySelectorAll<HTMLElement>(".word");
    const fades = root.querySelectorAll<HTMLElement>("[data-hero-fade]");
    gsap.set(words, { y: 80, opacity: 0 });
    gsap.set(fades, { y: 20, opacity: 0 });

    let tl: gsap.core.Timeline | undefined;
    const off = onPreloaderDone(() => {
      tl = gsap
        .timeline({ delay: 0.2 })
        .to(words, { y: 0, opacity: 1, duration: 1.1, stagger: 0.06, ease: "power3.out" })
        .to(fades, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.7");
    });

    return () => {
      off();
      tl?.kill();
      gsap.killTweensOf([words, fades]);
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex h-dvh flex-col justify-center overflow-hidden"
      aria-label="Introduction"
    >
      <HeroCanvas />

      <div className="relative z-card mx-auto w-full max-w-[1800px] px-6 lg:px-12">
        <p
          data-hero-fade
          className="mb-8 font-mono text-2xs uppercase tracking-[0.28em] text-limestone"
        >
          Sthapatya Vidya — The Science of Place
        </p>
        <h1>
          <span data-split className="block font-display text-7xl font-light italic text-stone">
            Where Form
          </span>
          <span data-split className="block font-display text-7xl font-semibold text-limestone">
            Finds Purpose.
          </span>
        </h1>
        <p
          data-hero-fade
          className="mt-8 max-w-sm font-body text-lg font-light leading-relaxed text-stone-dim"
        >
          Architecture that negotiates between earth, time, and the human body.
          <span className="mt-4 block font-mono text-2xs tracking-[0.18em] text-mist">
            PUNE · MUMBAI · AHMEDABAD · BENGALURU
          </span>
        </p>
      </div>

      <div
        data-hero-fade
        className="absolute inset-x-0 bottom-0 z-card flex items-end justify-between px-6 pb-6 lg:px-12"
      >
        <p className="font-mono text-2xs tracking-[0.18em] text-mist">
          18°32&apos;N&nbsp;&nbsp;73°51&apos;E — PUNE, INDIA — EST. 2012
        </p>
        <div className="relative h-10 w-px" aria-hidden="true">
          <span className="absolute inset-0 bg-rule" />
          <span className="animate-scroll-dot absolute left-1/2 top-0 h-1 w-1 -translate-x-1/2 bg-limestone" />
        </div>
      </div>
    </section>
  );
}
