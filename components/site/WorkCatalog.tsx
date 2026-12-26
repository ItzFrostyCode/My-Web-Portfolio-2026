"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { workMeta } from "@/content/site";
import { servicePages } from "@/content/service-pages";
import { ProjectCard } from "./ProjectCard";

// Filters follow the 4 services (same names as the Services menu).
const FILTERS = [{ id: "all", label: "All" }, ...servicePages.map((s) => ({ id: s.slug, label: s.title }))];
type FilterId = string;

/**
 * Project cards with filters — used on the Portfolio page (all projects)
 * and on Home (`limit` shows the first few, then a link to the full portfolio).
 */
export function WorkCatalog({ limit, filters = true }: { limit?: number; filters?: boolean }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const count = (f: FilterId) =>
    projects.filter((p) => {
      const m = workMeta[p.id];
      return f === "all" || (m?.services as string[] | undefined)?.includes(f);
    }).length;
  const list = projects.filter((p) => {
    const m = workMeta[p.id];
    return filter === "all" || (m?.services as string[] | undefined)?.includes(filter);
  });

  return (
    <>
      {/* One row: swipeable on phones, wraps normally on wider screens. Hidden on the Home preview. */}
      {filters && (
        <div
          className="no-scrollbar -mx-6 mb-10 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="group"
          aria-label="Filter projects"
        >
          {FILTERS.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={(e) => {
                  setFilter(f.id);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  on ? "bg-graphite text-paper" : "bg-surface-low text-muted hover:bg-leaf-soft hover:text-leaf-deep"
                }`}
              >
                {f.label} <span className={on ? "text-paper/60" : "text-faint"}>({count(f.id)})</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* initial={false}: cards are visible straight from the HTML on first load (no waiting for JS);
            filtering still animates cards in and out. */}
        <AnimatePresence mode="popLayout" initial={false}>
          {(limit ? list.slice(0, limit) : list).map((p, i) => {
            return (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={p} priority={!limit && i < 2} />
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {limit && list.length > limit && (
        <div className="mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-3.5 text-[14px] font-medium text-paper transition hover:bg-leaf-deep"
          >
            View full portfolio <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </>
  );
}
