"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Monogram } from "@/components/Monogram";
import VaastuMandala from "@/components/VaastuMandala";
import { useTextScramble } from "@/hooks/useTextScramble";
import { useISTClock } from "@/hooks/useClock";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "PROJECTS", href: "/projects" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

function ScrambleLink({ label, href, active }: { label: string; href: string; active: boolean }) {
  const { chars, scramble } = useTextScramble(label);
  return (
    <Link
      href={href}
      onMouseEnter={scramble}
      onFocus={scramble}
      className={cn(
        "font-body text-2xs font-normal uppercase tracking-[0.22em] transition-colors duration-300",
        active ? "text-limestone" : "text-stone-dim hover:text-stone",
      )}
    >
      {chars.map((c, i) => (
        <span key={i} className={c.scrambling ? "font-mono text-limestone" : undefined}>
          {c.char}
        </span>
      ))}
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const time = useISTClock();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-nav transition-[background-color,backdrop-filter,border-color] duration-[400ms]",
        scrolled
          ? "border-b border-rule bg-void/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-18 max-w-[1800px] items-center justify-between px-6 lg:px-12"
        aria-label="Primary"
      >
        <Link href="/" aria-label="Sanket Kalange & Associates — home" className="text-limestone">
          <Monogram className="h-7 w-auto" />
        </Link>

        <div className="hidden items-center gap-12 md:flex">
          {LINKS.map((l) => (
            <ScrambleLink key={l.href} {...l} active={pathname.startsWith(l.href)} />
          ))}
        </div>

        <div className="hidden font-mono text-2xs tracking-[0.18em] text-mist lg:block">
          <span suppressHydrationWarning>PUNE — {time || "··:··:··"} IST</span>
        </div>

        {/* Mobile hamburger: two 20px lines */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "block h-px w-5 bg-limestone transition-transform duration-300",
              open && "translate-y-[3.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-limestone transition-transform duration-300",
              open && "-translate-y-[3.5px] -rotate-45",
            )}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-modal flex h-dvh flex-col bg-void md:hidden"
          >
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <VaastuMandala className="h-[95vw] w-[95vw]" strokeOpacity={0.03} rotate={false} />
            </div>
            <div className="flex h-18 items-center justify-between px-6">
              <span className="font-mono text-2xs tracking-[0.22em] text-mist">MENU</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="relative flex h-10 w-10 items-center justify-center"
              >
                <span className="absolute block h-px w-5 rotate-45 bg-limestone" />
                <span className="absolute block h-px w-5 -rotate-45 bg-limestone" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-8 px-10" aria-label="Mobile">
              {[{ label: "Home", href: "/" }, ...LINKS.map((l) => ({ label: l.label.charAt(0) + l.label.slice(1).toLowerCase(), href: l.href }))].map(
                (l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: "easeOut" }}
                  >
                    <Link
                      href={l.href}
                      className={cn(
                        "font-display text-[48px] italic leading-tight",
                        pathname === l.href ? "text-limestone" : "text-stone",
                      )}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ),
              )}
            </nav>
            <div className="px-10 pb-10 font-mono text-2xs tracking-[0.18em] text-mist">
              18°32&apos;N 73°51&apos;E — PUNE, INDIA
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
