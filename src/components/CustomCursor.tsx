"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

type CursorState = "default" | "link" | "view" | "drag";

const RING_SIZE: Record<CursorState, number> = {
  default: 36,
  link: 56,
  view: 64,
  drag: 64,
};

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 120, damping: 14, mass: 0.8 });
  const ringY = useSpring(y, { stiffness: 120, damping: 14, mass: 0.8 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      document.documentElement.classList.add("cursor-active");
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || !(t instanceof Element)) return;
      if (t.closest('[data-cursor="drag"]')) setState("drag");
      else if (t.closest('[data-cursor="view"]')) setState("view");
      else if (t.closest("a,button,[role='button'],input,textarea,select,label,summary")) setState("link");
      else setState("default");
    };
    const onLeave = () => setVisible(false);
    // Keyboard navigation: restore the native focus experience.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        setVisible(false);
        document.documentElement.classList.remove("cursor-active");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("cursor-active");
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = RING_SIZE[state];

  return (
    <div aria-hidden="true">
      {/* dot — zero lag */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-cursor bg-limestone"
        style={{ x, y, translateX: "-50%", translateY: "-50%", borderRadius: "50%" }}
        animate={{
          width: 6,
          height: 6,
          opacity: visible && state === "default" ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
      />
      {/* ring — weighted spring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-cursor flex items-center justify-center border border-limestone"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", borderRadius: "50%" }}
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: state === "view" ? "rgba(8,8,8,0.55)" : "rgba(8,8,8,0)",
        }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {state === "view" && (
          <span className="relative flex items-center justify-center font-mono text-[8px] tracking-[0.2em] text-limestone">
            <span className="absolute -top-3 left-1/2 h-2 w-px -translate-x-1/2 bg-limestone" />
            <span className="absolute -bottom-3 left-1/2 h-2 w-px -translate-x-1/2 bg-limestone" />
            <span className="absolute -left-3 top-1/2 h-px w-2 -translate-y-1/2 bg-limestone" />
            <span className="absolute -right-3 top-1/2 h-px w-2 -translate-y-1/2 bg-limestone" />
            VIEW
          </span>
        )}
        {state === "drag" && (
          <span className="font-mono text-[10px] tracking-widest text-limestone">←→</span>
        )}
      </motion.div>
    </div>
  );
}
