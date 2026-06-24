"use client";

import Link from "next/link";
import VaastuMandala from "@/components/VaastuMandala";
import { useISTClock } from "@/hooks/useClock";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export default function Footer() {
  const time = useISTClock();

  return (
    <footer className="relative overflow-hidden border-t border-rule bg-void">
      <div
        className="pointer-events-none absolute -right-44 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <VaastuMandala className="h-[600px] w-[600px]" strokeOpacity={0.03} rotate={false} />
      </div>

      <div className="relative mx-auto grid max-w-[1800px] grid-cols-1 gap-14 px-6 py-22 md:grid-cols-4 lg:px-12">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-light italic leading-relaxed text-stone">
            Space rooted in purpose.
            <br />
            Form born from place.
          </p>
          <p className="mt-6 max-w-md font-body text-sm font-light leading-relaxed text-stone-dim">
            An architecture practice in Pune drawing from Sthapatya Vidya — the ancient Indian
            science of building — and fusing it with rigorous contemporary practice. We do not
            build trends. We build permanence.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="mb-5 font-mono text-2xs uppercase tracking-[0.28em] text-mist">
            Navigate
          </h3>
          <ul className="space-y-3">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-body text-sm font-light text-stone-dim transition-colors duration-300 hover:text-limestone"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-5 font-mono text-2xs uppercase tracking-[0.28em] text-mist">
            Studio
          </h3>
          <address className="mb-6 font-mono text-xs not-italic leading-loose text-stone-dim">
            STUDIO 4B, BANER ROAD
            <br />
            PUNE — 411 045
            <br />
            <a
              href="mailto:studio@sanketkalange.in"
              className="text-limestone transition-colors duration-300 hover:text-brass"
            >
              studio@sanketkalange.in
            </a>
          </address>
          <ul className="space-y-3">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm font-light text-stone-dim transition-colors duration-300 hover:text-limestone"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-rule">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-2 px-6 py-5 font-mono text-2xs tracking-[0.18em] text-mist sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <span>© {new Date().getFullYear()} SANKET KALANGE & ASSOCIATES</span>
          <span suppressHydrationWarning>PUNE — {time || "··:··:··"} IST</span>
        </div>
      </div>
    </footer>
  );
}
