"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/** Live reference to the active Lenis instance, so any component can drive scroll (e.g. a "back to top" button) through the same smoothing instead of fighting it with raw window.scrollTo. Null when reduced motion is on and Lenis was never created. */
export let lenisInstance: Lenis | null = null;

/**
 * Single source of truth for scrolling: Lenis smooths the scroll and runs its own
 * animation-frame loop (autoRaf).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: true,
    });
    lenisInstance = lenis;

    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
