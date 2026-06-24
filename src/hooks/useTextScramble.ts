"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const TICK_MS = 40;
const CYCLES = 6;

export interface ScrambleChar {
  char: string;
  scrambling: boolean;
}

/**
 * Letters individually cycle through random uppercase characters
 * (rendered in mono while scrambling) before settling back, staggered
 * left to right.
 */
export function useTextScramble(text: string) {
  const [chars, setChars] = useState<ScrambleChar[]>(() =>
    text.split("").map((char) => ({ char, scrambling: false })),
  );
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setChars(text.split("").map((char) => ({ char, scrambling: false })));
  }, [text]);

  const scramble = useCallback(() => {
    if (prefersReducedMotion()) return;
    if (timer.current) clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      frame += 1;
      setChars(
        text.split("").map((char, i) => {
          if (char === " " || frame >= CYCLES + i) {
            return { char, scrambling: false };
          }
          return {
            char: CHARSET[Math.floor(Math.random() * CHARSET.length)],
            scrambling: true,
          };
        }),
      );
      if (frame >= CYCLES + text.length && timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }
    }, TICK_MS);
  }, [text]);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  return { chars, scramble, stop };
}
