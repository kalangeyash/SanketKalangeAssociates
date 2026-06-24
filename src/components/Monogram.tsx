import { cn } from "@/lib/utils";

/**
 * Single-stroke letterforms for S · K · & · A, shared between the
 * preloader (animated draw-in) and the nav wordmark (static).
 * viewBox 0 0 360 140; vector-effect keeps strokes at true pixel width.
 */
export const MONOGRAM = {
  viewBox: "0 0 360 140",
  s: "M82 38 C82 24 68 16 52 16 C34 16 22 26 22 42 C22 60 38 65 52 70 C66 75 82 81 82 98 C82 114 68 124 50 124 C32 124 18 115 18 100",
  k: "M108 16 L108 124 M158 16 L110 72 L162 124",
  amp: "M250 124 C222 96 196 74 196 52 C196 32 208 20 224 20 C238 20 248 30 248 44 C248 62 230 72 212 86 C198 97 192 106 196 114 C201 124 218 128 232 116 L256 92",
  a: "M276 124 L308 16 L340 124 M286 88 L330 88",
} as const;

interface MonogramProps {
  className?: string;
  strokeWidth?: number;
  /** Optional ids so the preloader can target each glyph. */
  idPrefix?: string;
}

export function Monogram({ className, strokeWidth = 1.2, idPrefix }: MonogramProps) {
  const glyphs: Array<[string, string]> = [
    ["s", MONOGRAM.s],
    ["k", MONOGRAM.k],
    ["amp", MONOGRAM.amp],
    ["a", MONOGRAM.a],
  ];
  return (
    <svg
      viewBox={MONOGRAM.viewBox}
      className={cn("overflow-visible", className)}
      fill="none"
      aria-hidden="true"
    >
      {glyphs.map(([key, d]) => (
        <path
          key={key}
          id={idPrefix ? `${idPrefix}-${key}` : undefined}
          d={d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
