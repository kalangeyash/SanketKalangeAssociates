"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * SVG placeholders bypass the optimizer (vector resizing is a no-op and
 * Next 14's optimizer rejects SVG sources); raster images keep the
 * default /_next/image pipeline (AVIF/WebP via Accept negotiation).
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.endsWith(".svg")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}
