"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { prefersReducedMotion } from "@/lib/utils";

const STATS = [
  { value: 47, suffix: "+", label: "Projects Completed" },
  { value: 12, suffix: "", label: "Years in Practice" },
  { value: 8, suffix: "", label: "States of India" },
  { value: 3, suffix: "", label: "International Awards" },
];

const DURATION = 1800;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function Counter({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return;
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      setDisplay(Math.round(value * easeOutExpo(t)));
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [start, value]);

  return (
    <span className="font-display text-[clamp(4rem,7vw,7.5rem)] font-semibold leading-none text-limestone">
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });

  return (
    <section ref={ref} className="border-y border-rule bg-void-lifted py-30" aria-label="Studio in numbers">
      <div className="mx-auto grid max-w-[1800px] grid-cols-2 gap-y-14 px-6 lg:grid-cols-4 lg:px-12">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={
              i > 0
                ? "flex flex-col items-center text-center lg:border-l lg:border-rule"
                : "flex flex-col items-center text-center"
            }
          >
            <Counter value={stat.value} suffix={stat.suffix} start={inView} />
            <span className="mt-4 font-body text-sm font-light text-stone-dim">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
