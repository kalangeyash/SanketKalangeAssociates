"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn, isTouchDevice, prefersReducedMotion } from "@/lib/utils";

interface MagneticProps {
  children: React.ReactNode;
  /** Translation factor applied to the cursor offset. */
  strength?: number;
  /** Activation distance (px) from the element's edge. */
  radius?: number;
  className?: string;
}

export default function Magnetic({
  children,
  strength = 0.25,
  radius = 100,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Spring back ≈ cubic-bezier(0.34, 1.56, 0.64, 1)
  const sx = useSpring(x, { stiffness: 180, damping: 12, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 12, mass: 0.6 });

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const edgeX = Math.max(0, Math.abs(dx) - r.width / 2);
        const edgeY = Math.max(0, Math.abs(dy) - r.height / 2);
        if (Math.hypot(edgeX, edgeY) < radius) {
          x.set(dx * strength);
          y.set(dy * strength);
        } else {
          x.set(0);
          y.set(0);
        }
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [radius, strength, x, y]);

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} className={cn("inline-block", className)}>
      {children}
    </motion.div>
  );
}
