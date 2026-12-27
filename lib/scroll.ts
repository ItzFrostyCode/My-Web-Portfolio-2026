import { lenisInstance } from "@/components/providers/SmoothScroll";

const HEADER_OFFSET = -84;

/** Smooth-scroll to a section id (or "top"), going through Lenis when it's active.
 *  The section's own scroll-margin-top is applied too (84px for every `section[id]`, see globals.css);
 *  `offset` (negative) adds extra room on top of that, e.g. to clear a sticky bar. */
export function scrollToSection(id: string, offset = HEADER_OFFSET) {
  if (id === "top") {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.4 });
  } else {
    // Match Lenis, which also subtracts the element's scroll-margin-top.
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const top = el.getBoundingClientRect().top + window.scrollY - margin + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
