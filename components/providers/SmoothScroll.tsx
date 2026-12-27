"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/** Live reference to the active Lenis instance, so any component can drive scroll (e.g. a "back to top" button) through the same smoothing instead of fighting it with raw window.scrollTo. Null when reduced motion is on and Lenis was never created. */
export let lenisInstance: Lenis | null = null;

/**
 * Single source of truth for scrolling: Lenis smooths the scroll and runs its own
 * animation-frame loop (autoRaf).
 *
 * It also starts every new page at the top. Without this, clicking a link while Lenis is
 * still easing out of a scroll lets that leftover motion carry on into the next page, so it
 * opens halfway down (e.g. on a case study's "What I built" section).
 * Back/forward keep the browser's restored position, and links with a #hash keep their target.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return () => window.removeEventListener("popstate", onPop);

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: true,
    });
    lenisInstance = lenis;

    return () => {
      window.removeEventListener("popstate", onPop);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;
    if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
