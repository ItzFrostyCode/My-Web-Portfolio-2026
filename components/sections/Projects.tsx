"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Globe, MessageSquare, SquareCode } from "lucide-react";
import { projects } from "@/content/projects";
import type { Project, ProjectCategory } from "@/types";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ConsultationModal } from "@/components/ui/ConsultationModal";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";

const categoryStyles: Record<ProjectCategory, string> = {
  "Platform Project": "border-amber-400/40 text-amber-400",
  "Client Project": "border-emerald-glow/40 text-emerald-glow",
  "Own Project": "border-line text-cream",
  "School Project": "border-line text-cream-dim",
  "Ongoing Thesis": "border-sky-400/40 text-sky-400",
};

const categoryShort: Record<ProjectCategory, string> = {
  "Platform Project": "Platform",
  "Client Project": "Client",
  "Own Project": "Own",
  "School Project": "School",
  "Ongoing Thesis": "Thesis",
};

/** Only offer filters that actually have projects. */
const filterOptions: ("All" | ProjectCategory)[] = [
  "All",
  ...((Object.keys(categoryShort) as ProjectCategory[]).filter((c) =>
    projects.some((p) => p.category === c)
  )),
];

const cleanTitle = (t: string) => t.replace(/\s*\n\s*/g, " ");

export function Projects() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [consultProject, setConsultProject] = useState<string | null>(null);

  const visible = projects.filter((p) => active === "All" || p.category === active);
  const countFor = (f: "All" | ProjectCategory) =>
    f === "All" ? projects.length : projects.filter((p) => p.category === f).length;

  return (
    <>
      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-glow">
              Selected work
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-cream sm:text-6xl">
              Projects
            </h2>
          </div>

          {/* Segmented filter — scrolls sideways on narrow screens instead of wrapping. */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="-mx-4 flex max-w-[100vw] gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex rounded-full border border-line bg-ink-soft p-1">
              {filterOptions.map((f) => {
                const isActive = active === f;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(f)}
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors duration-300",
                      isActive
                        ? "bg-emerald-glow font-bold text-ink"
                        : "text-cream-dim hover:text-cream"
                    )}
                  >
                    {f === "All" ? "All" : categoryShort[f]}
                    <span className={cn("text-[0.65rem]", isActive ? "text-ink/70" : "text-cream-dim/60")}>
                      {countFor(f)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={i === 0 && active === "All"}
              onPreview={() => setSelectedProject(project)}
              onConsult={() => setConsultProject(cleanTitle(project.title))}
            />
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ConsultationModal
        isOpen={Boolean(consultProject)}
        onClose={() => setConsultProject(null)}
        projectName={consultProject || ""}
      />
    </>
  );
}

function ProjectCard({
  project,
  featured,
  onPreview,
  onConsult,
}: {
  project: Project;
  featured: boolean;
  onPreview: () => void;
  onConsult: () => void;
}) {
  const title = cleanTitle(project.title);
  const shownStack = project.stack.slice(0, featured ? 7 : 4);
  const extra = project.stack.length - shownStack.length;

  return (
    <motion.article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft transition-colors duration-300 hover:border-emerald-glow/30",
        featured && "md:col-span-2"
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/projects/${project.id}`}
        aria-label={`${title} — case study`}
        className={cn(
          "relative block overflow-hidden bg-ink",
          featured ? "aspect-video md:aspect-[21/9]" : "aspect-video"
        )}
      >
        <SmartImage
          src={project.image}
          alt={title}
          fill
          quality={90}
          sizes={featured ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 768px) 600px, 100vw"}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-emerald-glow">{project.index}</span>
          {project.category && (
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest",
                categoryStyles[project.category]
              )}
            >
              {categoryShort[project.category]}
            </span>
          )}
        </div>

        <Link href={`/projects/${project.id}`}>
          <h3 className="mt-3 text-xl font-bold leading-snug text-cream transition-colors duration-300 group-hover:text-emerald-glow sm:text-2xl">
            {title}
          </h3>
        </Link>
        {project.subtitle && (
          <p className="mt-1.5 line-clamp-2 text-sm text-cream-dim sm:text-base">{project.subtitle}</p>
        )}

        {shownStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {shownStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[0.7rem] text-cream-dim"
              >
                {tech}
              </span>
            ))}
            {extra > 0 && (
              <span className="px-1 py-0.5 font-mono text-[0.7rem] text-cream-dim/60">+{extra}</span>
            )}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-glow transition-all hover:gap-2.5"
          >
            Case study <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-1.5">
            <IconButton label="Quick UI preview" onClick={onPreview}>
              <Eye className="h-4 w-4" />
            </IconButton>
            <IconButton label="Discuss a similar project" onClick={onConsult}>
              <MessageSquare className="h-4 w-4" />
            </IconButton>
            {project.github && (
              <IconButton label={`${title} on GitHub`} href={project.github}>
                <SquareCode className="h-4 w-4" />
              </IconButton>
            )}
            {project.website && (
              <IconButton label={`${title} live site`} href={project.website}>
                <Globe className="h-4 w-4" />
              </IconButton>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function IconButton({
  label,
  onClick,
  href,
  children,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
}) {
  const cls =
    "flex h-9 w-9 items-center justify-center rounded-full border border-line text-cream-dim transition-colors duration-300 hover:border-emerald-glow hover:bg-emerald-glow hover:text-ink";
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={cls}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={cls}>
      {children}
    </button>
  );
}
