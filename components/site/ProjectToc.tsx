"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/scroll";

/** "Inside the project" side menu — highlights the section you're reading. */
export function ProjectToc({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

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
