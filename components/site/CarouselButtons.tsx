"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Previous / next buttons for a horizontal scroll-snap row (found by `targetId`).
 * Each press scrolls about one card; a button turns off at its end of the row.
 */
export function CarouselButtons({ targetId, label, className = "" }: { targetId: string; label: string; className?: string }) {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [targetId]);

  const step = (dir: 1 | -1) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > *");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth * 0.8) + gap), behavior: reduced ? "auto" : "smooth" });
  };

  const btn =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface text-graphite transition-colors hover:border-leaf hover:text-leaf-deep disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className={`flex gap-2 ${className}`}>
      <button type="button" className={btn} onClick={() => step(-1)} disabled={atStart} aria-controls={targetId} aria-label={`Previous ${label}`}>
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" className={btn} onClick={() => step(1)} disabled={atEnd} aria-controls={targetId} aria-label={`Next ${label}`}>
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
