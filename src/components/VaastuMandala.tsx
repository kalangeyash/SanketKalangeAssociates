"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { onPreloaderDone } from "@/lib/preloader";

const C = 400; // centre
const RADII = [380, 320, 260, 200, 150, 100, 60, 24];
const SQUARE_ROTATIONS = [0, 22.5, 45, 67.5];

function squarePoints(half: number, deg: number): string {
  const rad = (deg * Math.PI) / 180;
  const corners = [
    [-half, -half],
    [half, -half],
    [half, half],
    [-half, half],
  ];
  return corners
    .map(([x, y]) => {
      const rx = x * Math.cos(rad) - y * Math.sin(rad) + C;
      const ry = x * Math.sin(rad) + y * Math.cos(rad) + C;
      return `${rx.toFixed(2)},${ry.toFixed(2)}`;
    })
    .join(" ");
}

interface VaastuMandalaProps {
  className?: string;
  /** Stroke opacity for the geometry. Hero: 0.035 · elsewhere: 0.018 */
  strokeOpacity?: number;
  /** Animate the 48 strokes drawing in (after the preloader exits). */
  draw?: boolean;
  /** Imperceptible 180s ambient rotation. */
  rotate?: boolean;
}

export default function VaastuMandala({
  className,
  strokeOpacity = 0.035,
  draw = false,
  rotate = true,
}: VaastuMandalaProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const squares = useMemo(() => {
    const inscribedHalf = 380 / Math.SQRT2 + 40; // first square inscribed in outer circle
    return SQUARE_ROTATIONS.map((deg, i) => ({
      points: squarePoints(inscribedHalf - i * 40, deg + 45),
      key: `sq-${deg}`,
    }));
  }, []);

  const radials = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => {
        const a = (i * 11.25 * Math.PI) / 180;
        return {
          x2: C + 380 * Math.cos(a),
          y2: C + 380 * Math.sin(a),
          key: `radial-${i}`,
        };
      }),
    [],
  );

  const diagonals = useMemo(
    () =>
      [45, 135, 225, 315].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return {
          x1: C - 380 * Math.cos(a),
          y1: C - 380 * Math.sin(a),
          x2: C + 380 * Math.cos(a),
          y2: C + 380 * Math.sin(a),
          key: `diag-${deg}`,
        };
      }),
    [],
  );

  useEffect(() => {
    if (!draw || !svgRef.current) return;
    const strokes = svgRef.current.querySelectorAll<SVGElement>("[data-stroke]");
    if (prefersReducedMotion()) return;

    gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
    const off = onPreloaderDone(() => {
      gsap.to(strokes, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.out",
        stagger: 0.025,
        overwrite: true,
      });
    });
    return off;
  }, [draw]);

  const strokeProps = {
    stroke: "var(--limestone)",
    strokeWidth: 0.5,
    pathLength: 1,
    "data-stroke": true,
  } as const;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 800"
      className={cn(rotate && "animate-mandala", className)}
      fill="none"
      aria-hidden="true"
      style={{ opacity: strokeOpacity / 0.035 }}
    >
      <g opacity={0.035}>
        {RADII.map((r) => (
          <circle key={`c-${r}`} cx={C} cy={C} r={r} {...strokeProps} />
        ))}
        {squares.map((sq) => (
          <polygon key={sq.key} points={sq.points} {...strokeProps} />
        ))}
        {radials.map((l) => (
          <line key={l.key} x1={C} y1={C} x2={l.x2} y2={l.y2} {...strokeProps} />
        ))}
        {diagonals.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} {...strokeProps} />
        ))}
      </g>
    </svg>
  );
}

/** Fixed full-viewport mandala the whole site scrolls over. */
export function MandalaBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-base flex items-center justify-center"
      aria-hidden="true"
    >
      <VaastuMandala
        draw
        className="h-[min(800px,95vw)] w-[min(800px,95vw)] shrink-0"
        strokeOpacity={0.035}
      />
    </div>
  );
}
