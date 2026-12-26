import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { workMeta } from "@/content/site";
import { Shot } from "./Shot";

/**
 * The one portfolio card used everywhere (Home, Portfolio page, "More from Joshua"):
 * the whole screenshot on a soft tint, with the title and arrow sitting at the bottom.
 */
export function ProjectCard({
  project: p,
  headingLevel = "h2",
  priority = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
  /** Load the image right away (for cards visible when the page opens). */
  priority?: boolean;
}) {
  const m = workMeta[p.id];
  const Heading = headingLevel;
  const title = p.title.replace("\n", " ");

  return (
    <Link href={`/portfolio/${p.id}`} className="group block">
      <div
        className={`relative aspect-[16/12] overflow-hidden rounded-[28px] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-30px_rgba(17,21,20,0.45)] ${m?.tint ?? "bg-surface-low"}`}
      >
        <div className="absolute inset-x-[5%] bottom-[22%] top-[6%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          <Shot fit src={p.image} alt={`${title} preview`} sizes="(min-width: 768px) 600px, 92vw" priority={priority} />
        </div>
        {p.status?.toLowerCase().includes("live") && (
          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-semibold text-leaf-deep backdrop-blur">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-leaf" /> Live
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-paper/85 via-paper/50 to-transparent px-6 pb-5 pt-10 sm:px-7 sm:pb-6">
          <Heading className="min-w-0 line-clamp-2 text-balance font-head text-[22px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[26px] md:text-[20px] lg:text-[26px]">
            {title}
          </Heading>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface shadow-sm transition-all duration-300 group-hover:bg-leaf group-hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
