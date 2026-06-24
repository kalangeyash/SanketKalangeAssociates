"use client";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/utils";

const QUOTE =
  "Sanket and his team did not design a house for us. They designed a life for us. The light at 6am in our bedroom is the best alarm clock we have ever had.";

export default function Testimonial() {
  const { ref: viewRef, inView } = useInView({ threshold: 0.4, triggerOnce: true });
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const prepared = useRef(false);

  // Hide words only once JS runs, so the quote stays readable without it.
  useEffect(() => {
    if (prefersReducedMotion() || !quoteRef.current) return;
    gsap.set(quoteRef.current.querySelectorAll("[data-word]"), { opacity: 0 });
    prepared.current = true;
  }, []);

  useEffect(() => {
    if (!inView || !quoteRef.current || !prepared.current) return;
    gsap.to(quoteRef.current.querySelectorAll("[data-word]"), {
      opacity: 1,
      duration: 0.7,
      ease: "power1.inOut",
      stagger: 0.035,
    });
  }, [inView]);

  return (
    <section
      ref={viewRef}
      className="flex min-h-[60vh] items-center bg-void py-30"
      aria-label="Client testimonial"
    >
      <figure className="mx-auto max-w-3xl px-6 text-center">
        <svg
          viewBox="0 0 48 36"
          className="mx-auto mb-10 h-20 w-20 text-limestone opacity-40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 36V22.6C0 9.4 7.4 1.8 19.4 0l2.2 5.8C13.8 8 10 12.4 9.6 18H20v18H0Zm28 0V22.6C28 9.4 35.4 1.8 47.4 0l2.2 5.8C41.8 8 38 12.4 37.6 18H48v18H28Z" transform="scale(0.86)" />
        </svg>

        <blockquote
          ref={quoteRef}
          className="font-display text-5xl font-light italic leading-snug text-stone max-lg:text-2xl"
        >
          &ldquo;
          {QUOTE.split(" ").map((word, i) => (
            <span key={i} data-word className="inline">
              {word}{" "}
            </span>
          ))}
          &rdquo;
        </blockquote>

        <figcaption className="mt-10">
          <p className="font-body text-sm font-normal tracking-wider text-stone-dim">
            RAHUL &amp; PRIYA DESHPANDE
          </p>
          <p className="mt-2 font-mono text-2xs tracking-[0.18em] text-mist">
            THE BASALT RESIDENCE · PUNE · 2023
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
