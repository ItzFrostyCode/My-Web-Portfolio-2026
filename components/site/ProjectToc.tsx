"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToSection } from "@/lib/scroll";

type Section = { id: string; label: string };

/** Extra room for this bar (~52px), on top of the sections' 84px scroll-margin that already clears the header. */
const BAR_OFFSET = -52;

function useActiveSection(sections: Section[]) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    let frame = 0;
    // The active section is the last one whose top has passed 35% of the screen
    // (the first one until then), so it is right at the top of the page and after jumps too.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);
  return active;
}

/**
 * "Inside the project" menu that highlights the section you're reading.
 * - `side`: the tall list in the desktop sidebar.
 * - `bar`: a sticky row of chips under the header for phones and tablets
 *   (like the sub-navigation on Apple's product pages).
 */
export function ProjectToc({ sections, variant = "side" }: { sections: Section[]; variant?: "side" | "bar" }) {
  const active = useActiveSection(sections);
  const rowRef = useRef<HTMLOListElement>(null);

  // Keep the active chip in view inside the sideways-scrolling bar.
  useEffect(() => {
    if (variant !== "bar") return;
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!row || !chip) return;
    const left = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active, variant]);

  if (variant === "bar") {
    return (
      <nav aria-label="Inside the project" className="border-b border-outline bg-paper/85 backdrop-blur-xl">
        <ol ref={rowRef} className="no-scrollbar mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6 py-2.5">
          {sections.map((s) => {
            const on = s.id === active;
            return (
              <li key={s.id} className="shrink-0">
                <a
                  data-id={s.id}
                  href={`#${s.id}`}
                  aria-current={on ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(s.id, BAR_OFFSET);
                  }}
                  className={`inline-flex h-8 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition-colors duration-300 ${
                    on ? "bg-graphite text-paper" : "bg-surface-low text-muted hover:text-graphite"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  return (
    <nav aria-label="Inside the project">
      <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Inside the project</p>
      <ol>
        {sections.map((s, i) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(s.id);
                }}
                className={`relative block border-b py-3.5 text-[15px] transition-colors ${
                  on ? "border-transparent text-graphite" : "border-outline text-muted hover:text-graphite"
                }`}
              >
                {String(i + 1).padStart(2, "0")} {s.label}
                <span
                  className={`absolute -bottom-px left-0 h-[2px] bg-leaf transition-all duration-500 ${on ? "w-full" : "w-0"}`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
