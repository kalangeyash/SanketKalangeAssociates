"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MONOGRAM } from "@/components/Monogram";
import { markPreloaderDone, SESSION_KEY } from "@/lib/preloader";
import { prefersReducedMotion } from "@/lib/utils";

const WORDMARK = "SANKET KALANGE & ASSOCIATES";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [finished, setFinished] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const root = rootRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return;

    const finish = () => {
      markPreloaderDone();
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* private mode */
      }
      setFinished(true);
    };

    let skip = false;
    try {
      skip = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      /* private mode */
    }

    if (skip || prefersReducedMotion()) {
      // Returning visitor within the session: 400ms fade only.
      const tween = gsap.to(root, {
        autoAlpha: 0,
        duration: 0.4,
        ease: "power1.out",
        onComplete: finish,
      });
      return () => {
        tween.kill();
      };
    }

    const ctx = gsap.context(() => {
      const drama = "power3.inOut"; // ≈ cubic-bezier(0.76, 0, 0.24, 1)
      const tl = gsap.timeline();

      gsap.set("[data-glyph]", { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 });
      gsap.set("[data-char]", { opacity: 0 });
      gsap.set("[data-caret]", { opacity: 0 });

      // 0ms — SK traces in like a fine pen
      tl.to(["#pre-s", "#pre-k"], { strokeDashoffset: 0, duration: 1.4, ease: drama }, 0)
        // 1400ms — ampersand
        .to("#pre-amp", { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, 1.4)
        // 1700ms — A
        .to("#pre-a", { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" }, 1.7)
        // 2000ms — ghost fill at 5%
        .to("[data-glyph]", { fillOpacity: 0.05, duration: 0.4, ease: "power1.out" }, 2.0)
        // 2200ms — wordmark types in, 30ms per character
        .set("[data-caret]", { opacity: 1 }, 2.2)
        .to("[data-char]", { opacity: 1, duration: 0.01, stagger: 0.03 }, 2.2)
        // 2900ms — scale up + fade the inner stage
        .to(inner, { scale: 1.08, opacity: 0, duration: 0.3, ease: "power2.in" }, 2.9)
        // 3200ms — curtain slides off; site enters behind it
        .add(() => finish(), 3.2)
        .to(root, { y: "-100vh", duration: 0.6, ease: drama }, 3.2);
    }, root);

    return () => ctx.revert();
  }, []);

  if (finished) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-loader flex items-center justify-center bg-void"
      aria-hidden="true"
    >
      <div ref={innerRef} className="flex flex-col items-center gap-10 px-6">
        <svg
          viewBox={MONOGRAM.viewBox}
          className="w-[min(320px,70vw)] overflow-visible text-limestone"
        >
          {(
            [
              ["s", MONOGRAM.s],
              ["k", MONOGRAM.k],
              ["amp", MONOGRAM.amp],
              ["a", MONOGRAM.a],
            ] as const
          ).map(([key, d]) => (
            <path
              key={key}
              id={`pre-${key}`}
              data-glyph
              d={d}
              pathLength={1}
              stroke="var(--limestone)"
              strokeWidth={0.8}
              fill="var(--limestone)"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <p className="font-mono text-2xs tracking-[0.32em] text-stone-dim">
          {mounted &&
            WORDMARK.split("").map((char, i) => (
              <span key={i} data-char>
                {char === " " ? " " : char}
              </span>
            ))}
          <span data-caret className="animate-caret ml-1 inline-block text-limestone">
            ▍
          </span>
        </p>
      </div>
    </div>
  );
}
