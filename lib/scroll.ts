import { lenisInstance } from "@/components/providers/SmoothScroll";

const HEADER_OFFSET = -84;

/** Smooth-scroll to a section id (or "top"), going through Lenis when it's active. */
export function scrollToSection(id: string) {
  if (id === "top") {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
