import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Code2, Quote, Sparkles } from "lucide-react";
import { projects } from "@/content/projects";
import { projectPalettes } from "@/content/project-palettes";
import { caseStudyTaglines, teamProjects } from "@/content/case-studies";
import { testimonials } from "@/content/testimonials";
import { workMeta } from "@/content/site";
import { Reveal, Rise } from "@/components/site/Reveal";
import { Shot } from "@/components/site/Shot";
import { ProjectToc } from "@/components/site/ProjectToc";
import { ContactCta } from "@/components/site/ContactCta";
import { ProjectCard } from "@/components/site/ProjectCard";

/**
 * One case-study template for every project, filled from content/projects.
 * Sections only appear when the project has content for them.
 */

type Props = { params: Promise<{ id: string }> };

/** Feedback quotes that belong to a specific project (testimonial id). */
const FEEDBACK_FOR: Record<string, string> = { "ssc-sti-college-davao": "1" };

const clean = (t: string) => t.replace("\n", " ");
const firstSentence = (t: string) => t.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? t;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return { title: `${clean(p.title)} — Case study · Joshua Arabejo`, description: p.subtitle ?? p.description };
}

function SectionHead({ n, label, title, lead }: { n: string; label: string; title: string; lead?: string }) {
  return (
    <div className="mb-10">
      <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-leaf-deep">
        {n} / {label}
      </p>
      <h2 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-balance sm:text-[52px] lg:text-[60px]">
        {title}
      </h2>
      {lead && <p className="mt-6 max-w-3xl text-[18px] leading-relaxed text-muted sm:text-[20px]">{lead}</p>}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const p = projects[index];
  const m = workMeta[p.id];
  const title = clean(p.title);
  const kind = m?.kind === "desktop" ? "Desktop app" : "Web app";
  const tagline = caseStudyTaglines[p.id] ?? p.subtitle ?? title;
  const palette = projectPalettes[p.id] ?? [];
  const feedback = testimonials.find((t) => t.id === FEEDBACK_FOR[p.id]);
  const deliveries = p.features?.length ? p.features : p.contributions ?? [];
  const extras = p.features?.length ? p.contributions ?? [] : [];
  const images = [...new Set([p.image, p.demoImage, ...(p.screenshots ?? [])].filter(Boolean) as string[])];
  const more = [1, 2].map((k) => projects[(index + k) % projects.length]);
  const we = teamProjects.has(p.id) ? "we" : "I";

  // Build the section list from what this project actually has.
  const sections = [
    { id: "overview", label: "Overview", show: true },
    { id: "problem", label: "The problem", show: !!p.problem },
    { id: "built", label: `What ${we} built`, show: !!p.solution },
    { id: "deliveries", label: "Key deliveries", show: deliveries.length > 0 },
    { id: "visual", label: "Visual system", show: palette.length > 0 || p.stack.length > 0 },
    { id: "feedback", label: "Feedback", show: !!feedback },
    { id: "behind", label: "Behind the build", show: !!p.funFact || !!p.website || !!p.github },
  ].filter((s) => s.show);
  const num = (sid: string) => String(sections.findIndex((s) => s.id === sid) + 1).padStart(2, "0");

  return (
    <main>
      {/* Top bar */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex items-center justify-between border-b border-outline py-4 text-[14px]">
          <span className="text-muted">
            Case study / {p.category ?? kind}
          </span>
          <Link href="/portfolio" className="inline-flex items-center gap-1 border-b border-graphite/40 pb-0.5 hover:border-leaf hover:text-leaf-deep">
            Back to portfolio <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Title */}
      <section className="mx-auto max-w-[1200px] px-6 pb-8 pt-12 lg:px-10 lg:pt-16">
        <Rise>
          <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.14em]">
            {kind} · {p.category ?? "Project"}
          </p>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <h1 className="lg:col-span-7">
              <span className="font-head text-[56px] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-[88px] lg:text-[104px]">
                {title}
              </span>
              <span aria-hidden="true" className="ml-1 inline-block h-[0.16em] w-[0.16em] bg-leaf align-baseline text-[56px] sm:text-[88px] lg:text-[104px]" />
            </h1>
            {p.subtitle && (
              <p className="text-balance font-head text-[24px] font-medium leading-snug tracking-[-0.02em] sm:text-[30px] lg:col-span-5 lg:pb-3">
                {p.subtitle}
              </p>
            )}
          </div>
        </Rise>
      </section>

      {/* Hero card */}
      <section className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Rise>
          <div className={`relative overflow-hidden rounded-[32px] ${m?.tint ?? "bg-tint-sage"}`}>
            <span aria-hidden="true" className="absolute -right-[18%] -top-[30%] h-[150%] w-[75%] rounded-full bg-surface/50" />
            <div className="relative grid grid-cols-1 items-center gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
              <div className="lg:col-span-5">
                <p className="mb-8 text-[14px] font-medium">
                  {title} / {p.category ?? kind}
                </p>
                <p className="mb-8 text-balance font-head text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[60px]">
                  {tagline}
                </p>
                <p className="mb-8 max-w-sm text-[16px] leading-relaxed text-graphite/70">{firstSentence(p.description)}</p>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em]">
                  {p.stack.slice(0, 3).join(" / ")}
                </p>
              </div>
              <div className="relative h-[260px] sm:h-[380px] lg:col-span-7 lg:h-[460px]">
                <Shot fit src={p.image} alt={`${title} preview`} sizes="(min-width: 1024px) 700px, 92vw" priority />
              </div>
            </div>
          </div>
        </Rise>

        {/* Meta row */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-outline py-10 lg:grid-cols-4">
            {[
              { k: "Project", v: `${p.category ?? kind} · ${kind}` },
              { k: "My role", v: p.role },
              { k: "Built with", v: p.stack.slice(0, 4).join(" · ") },
              { k: "Status", v: p.status },
            ]
              .filter((x) => x.v)
              .map((x) => (
                <div key={x.k}>
                  <dt className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{x.k}</dt>
                  <dd className="text-[17px] leading-snug">{x.v}</dd>
                </div>
              ))}
          </dl>
        </Reveal>
      </section>

      {/* Sidebar + sections */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <ProjectToc sections={sections.map(({ id: sid, label }) => ({ id: sid, label }))} />
          </div>
        </aside>

        <div className="space-y-28 lg:col-span-9">
          {/* Overview */}
          <section id="overview">
            <Reveal>
              <SectionHead n={num("overview")} label="Overview" title={`${title} at a glance.`} lead={p.description} />
            </Reveal>
            {p.metrics && p.metrics.length > 0 && (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {p.metrics.slice(0, 3).map((mt, i) => (
                  <Reveal key={mt.label} delay={i * 0.06}>
                    <div className="border-t border-outline pt-6">
                      <p className="mb-6 text-[13px] text-leaf-deep">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mb-2 font-head text-[32px] font-semibold leading-none tracking-[-0.03em]">{mt.value}</p>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.1em]">{mt.label}</p>
                      {mt.subtext && <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{mt.subtext}</p>}
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </section>

          {/* Problem */}
          {p.problem && (
            <section id="problem">
              <Reveal>
                <SectionHead n={num("problem")} label="The problem" title="What needed fixing." lead={p.problem} />
              </Reveal>
            </section>
          )}

          {/* What I built + screens */}
          {p.solution && (
            <section id="built">
              <Reveal>
                <SectionHead n={num("built")} label={`What ${we} built`} title="The answer, built end to end." lead={p.solution} />
              </Reveal>
              <Reveal>
                <div className={`rounded-[28px] p-6 sm:p-10 ${m?.tint ?? "bg-tint-sage"}`}>
                  <div
                    className={`grid items-center gap-6 ${
                      images.length === 1 ? "grid-cols-1" : images.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {images.map((src, i) => (
                      <figure key={src} className="flex flex-col items-center gap-3">
                        <div
                          className={`relative w-full ${
                            images.length === 1 ? "h-[260px] sm:h-[420px] lg:h-[500px]" : "h-[220px] sm:h-[300px]"
                          }`}
                        >
                          <Shot fit src={src} alt={`${title} screen ${i + 1}`} sizes="(min-width: 1024px) 760px, 92vw" />
                        </div>
                        {images.length > 1 && <figcaption className="text-[13px] text-muted">Screen {String(i + 1).padStart(2, "0")}</figcaption>}
                      </figure>
                    ))}
                  </div>
                </div>
              </Reveal>
            </section>
          )}

          {/* Key deliveries */}
          {deliveries.length > 0 && (
            <section id="deliveries">
              <Reveal>
                <SectionHead n={num("deliveries")} label="Key deliveries" title="What it can do." />
              </Reveal>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {deliveries.slice(0, 4).map((d, i) => (
                  <Reveal key={d} delay={(i % 2) * 0.06} className="h-full">
                    <div className="h-full rounded-[24px] bg-surface-low p-7">
                      <p className="mb-5 text-[13px] text-leaf-deep">{String(i + 1).padStart(2, "0")}</p>
                      <p className="text-[16px] leading-relaxed">{d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              {[...deliveries.slice(4), ...extras].length > 0 && (
                <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
                  {[...deliveries.slice(4), ...extras].map((d, i) => (
                    <Reveal key={d} delay={(i % 3) * 0.05}>
                      <div className="border-t border-outline pt-6">
                        <p className="mb-4 text-[13px] text-leaf-deep">{String(i + 5).padStart(2, "0")}</p>
                        <p className="text-[15px] leading-relaxed text-muted">{d}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Visual system */}
          {(palette.length > 0 || p.stack.length > 0) && (
            <section id="visual">
              <Reveal>
                <SectionHead
                  n={num("visual")}
                  label="Visual system"
                  title="Colors & tools."
                  lead="The main colors pulled from the interface, and the tools it was built with."
                />
              </Reveal>
              {palette.length > 0 && (
                <Reveal>
                  <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {palette.map((c, i) => (
                      <div key={c}>
                        <div className="mb-3 h-24 rounded-2xl ring-1 ring-black/10" style={{ background: c }} />
                        <p className="text-[14px] font-medium">Color {String(i + 1).padStart(2, "0")}</p>
                        <p className="font-mono text-[12px] uppercase text-muted">{c}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
              <Reveal>
                <div className="rounded-[24px] bg-surface-low p-7 sm:p-8">
                  <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Built with</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-full border border-outline bg-surface px-3.5 py-1.5 text-[13.5px] font-medium">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </section>
          )}

          {/* Feedback */}
          {feedback && (
            <section id="feedback">
              <Reveal>
                <SectionHead n={num("feedback")} label="Feedback" title="What they said." />
              </Reveal>
              <Reveal>
                <figure className="rounded-[28px] border border-outline bg-surface p-8 sm:p-10">
                  <Quote className="mb-5 h-8 w-8 text-leaf" />
                  <blockquote className="mb-6 text-[19px] leading-relaxed">&ldquo;{feedback.quote}&rdquo;</blockquote>
                  <figcaption>
                    <p className="font-semibold">{feedback.author}</p>
                    <p className="text-[14px] text-muted">
                      {feedback.organization}
                      {feedback.metric ? ` · ${feedback.metric}` : ""}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </section>
          )}

          {/* Behind the build */}
          {(p.funFact || p.website || p.github) && (
            <section id="behind">
              <Reveal>
                <SectionHead n={num("behind")} label="Behind the build" title="A little extra." />
              </Reveal>
              {p.funFact && (
                <Reveal>
                  <p className="mb-8 flex items-start gap-3 rounded-[24px] bg-tint-sand p-7 text-[17px] leading-relaxed">
                    <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#b45309]" />
                    {p.funFact}
                  </p>
                </Reveal>
              )}
              <div className="flex flex-nowrap gap-2 sm:gap-3">
                {p.website && (
                  <a href={p.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-graphite whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium text-paper transition hover:bg-leaf-deep">
                    Visit website <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-surface whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium transition hover:border-leaf hover:text-leaf-deep">
                    <Code2 className="h-4 w-4" /> View code
                  </a>
                )}
                <Link href="/contact" className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-surface whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium transition hover:border-leaf hover:text-leaf-deep">
                  <span className="sm:hidden">Ask about it</span>
                  <span className="hidden sm:inline">Ask about this project</span>
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* More work */}
      <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Explore the work</p>
            <h2 className="text-[30px] font-semibold tracking-[-0.03em] sm:text-[36px]">More from Joshua.</h2>
          </div>
          <Link href="/portfolio" className="inline-flex items-center gap-1.5 rounded-full bg-graphite px-5 py-2.5 text-[14px] font-medium text-paper transition hover:bg-leaf-deep">
            Full portfolio <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {more.map((proj) => (
            <Reveal key={proj.id}>
              <ProjectCard project={proj} headingLevel="h3" />
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta eyebrow="Get in touch" title="What's next?" />
    </main>
  );
}
