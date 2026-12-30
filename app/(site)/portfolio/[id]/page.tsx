import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2, Quote, Sparkles } from "lucide-react";
import { imageMeta } from "@/content/image-meta";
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
import { TechStack } from "@/components/site/TechStack";
import { DeliveryList } from "@/components/site/DeliveryList";

/**
 * One case-study template for every project, filled from content/projects.
 * Sections only appear when the project has content for them.
 */

type Props = { params: Promise<{ id: string }> };

/** Feedback quotes that belong to a specific project (testimonial id). */
const FEEDBACK_FOR: Record<string, string> = { "ssc-sti-college-davao": "1" };

const clean = (t: string) => t.replace("\n", " ");
const ratioOf = (src: string) => {
  const m = imageMeta[src];
  return m ? m.width / m.height : 16 / 10;
};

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
    <div className="mb-6 sm:mb-8">
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-leaf-deep">
        {n} / {label}
      </p>
      <h2 className="text-balance text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[44px] lg:text-[52px]">
        {title}
      </h2>
      {/* pre-line: a blank line ("\n\n") in the content shows as a new paragraph. */}
      {lead && <p className="mt-4 max-w-3xl whitespace-pre-line text-pretty text-[16px] leading-[1.7] text-muted sm:mt-5 sm:text-[18px]">{lead}</p>}
    </div>
  );
}

/** A screenshot on its soft tint, with the same breathing room on every side. */
function Stage({ src, alt, tint, sizes, priority }: { src: string; alt: string; tint: string; sizes: string; priority?: boolean }) {
  return (
    <div className={`rounded-[24px] p-5 sm:rounded-[32px] sm:p-10 lg:p-14 ${tint}`}>
      {/* Tall full-page captures are capped in height so they don't take over a phone screen. */}
      <div className="relative mx-auto max-h-[560px] w-full max-w-[920px]" style={{ aspectRatio: String(ratioOf(src)) }}>
        <Shot fit src={src} alt={alt} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const p = projects[index];
  const m = workMeta[p.id];
  const tint = m?.tint ?? "bg-tint-sage";
  const title = clean(p.title);
  const kind = m?.kind === "desktop" ? "Desktop app" : "Web app";
  const tagline = caseStudyTaglines[p.id] ?? `${title} at a glance.`;
  const palette = projectPalettes[p.id] ?? [];
  const feedback = testimonials.find((t) => t.id === FEEDBACK_FOR[p.id]);
  const deliveries = [...(p.features?.length ? p.features : []), ...(p.contributions ?? [])];
  // The cover already sits in the hero, so the "What I built" gallery only shows the other screens.
  const moreShots = [...new Set([p.demoImage, ...(p.screenshots ?? [])].filter(Boolean) as string[])].filter((src) => src !== p.image);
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
  const toc = sections.map(({ id: sid, label }) => ({ id: sid, label }));
  const num = (sid: string) => String(sections.findIndex((s) => s.id === sid) + 1).padStart(2, "0");

  const pill =
    "inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-[14px] font-medium transition";
  const isLive = !!p.website && !!p.status?.toLowerCase().includes("live");
  const host = p.website ? new URL(p.website).hostname : null;

  const websiteLink = p.website && (
    <a href={p.website} target="_blank" rel="noreferrer" className={`${pill} bg-graphite text-paper hover:bg-leaf-deep`}>
      Visit website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
  const codeLink = p.github && (
    <a href={p.github} target="_blank" rel="noreferrer" className={`${pill} border border-outline bg-surface hover:border-leaf hover:text-leaf-deep`}>
      <Code2 className="h-4 w-4" aria-hidden="true" /> View code
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );

  return (
    <main>
      {/* Top bar */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="border-b border-outline py-3 text-[13px] sm:py-4 sm:text-[14px]">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-leaf-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
          </Link>
        </div>
      </div>

      {/* Title + the project's links, so a live site is one click away without scrolling */}
      <section className="mx-auto max-w-[1200px] px-6 pt-8 sm:pt-12 lg:px-10 lg:pt-16">
        <Rise>
          <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h1 className="min-w-0 font-head text-[44px] font-semibold leading-[0.98] tracking-[-0.05em] min-[400px]:text-[50px] sm:text-[72px] lg:flex-1 lg:text-[72px] xl:text-[88px]">
              {title}
              <span aria-hidden="true" className="ml-1 inline-block h-[0.16em] w-[0.16em] bg-leaf align-baseline" />
            </h1>
            {p.subtitle && (
              <p className="text-pretty font-head text-[19px] font-medium leading-snug tracking-[-0.02em] text-muted sm:text-[24px] lg:max-w-[320px] lg:shrink-0 lg:pb-2.5 lg:text-right lg:text-[24px] xl:max-w-[360px] xl:text-[26px]">
                {p.subtitle}
              </p>
            )}
          </div>
          {(websiteLink || codeLink) && (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {websiteLink}
                {codeLink}
              </div>
              {isLive && host && (
                <p className="inline-flex min-w-0 items-center gap-2 text-[14px] text-muted">
                  <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
                  <span className="truncate">Live at {host}</span>
                </p>
              )}
            </div>
          )}
        </Rise>
      </section>

      {/* Hero screenshot + quick facts */}
      <section className="mx-auto max-w-[1200px] px-6 pt-8 sm:pt-12 lg:px-10">
        <Rise delay={0.08}>
          <Stage src={p.image} alt={`${title} preview`} tint={tint} sizes="(min-width: 1024px) 920px, 90vw" priority />
        </Rise>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 sm:py-10 md:grid-cols-4">
          {[
            { k: "Project", v: p.category ?? "Personal project" },
            { k: "Platform", v: kind },
            { k: "My role", v: p.role },
            { k: "Status", v: p.status },
          ]
            .filter((x) => x.v)
            .map((x) => (
              <div key={x.k} className="min-w-0">
                <dt className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted sm:text-[12px]">{x.k}</dt>
                <dd className="text-[15px] leading-snug sm:text-[17px]">{x.v}</dd>
              </div>
            ))}
        </dl>
      </section>

      {/* Sections: sticky chips on phones/tablets, sidebar on desktop */}
      <div>
        <div className="sticky top-[72px] z-30 lg:hidden">
          <ProjectToc sections={toc} variant="bar" />
        </div>

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:border-t lg:border-outline lg:px-10 lg:py-20">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <ProjectToc sections={toc} />
            </div>
          </aside>

          <div className="min-w-0 space-y-16 sm:space-y-20 lg:col-span-9 lg:space-y-24">
            {/* Overview */}
            <section id="overview">
              <Reveal>
                <SectionHead n={num("overview")} label="Overview" title={tagline} lead={p.description} />
              </Reveal>
              {p.metrics && p.metrics.length > 0 && (
                <Reveal>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 sm:gap-6">
                    {p.metrics.slice(0, 3).map((mt) => (
                      <li key={mt.label} className="flex items-center gap-5 border-t border-outline py-4 sm:block sm:pb-0 sm:pt-6">
                        <p className="min-w-[4.5rem] shrink-0 font-head text-[30px] font-semibold leading-none tracking-[-0.03em] sm:mb-3 sm:text-[40px]">
                          {mt.value}
                        </p>
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.1em]">{mt.label}</p>
                          {mt.subtext && <p className="mt-1 text-[14px] leading-relaxed text-muted">{mt.subtext}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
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

            {/* What I built (+ extra screens, if any) */}
            {p.solution && (
              <section id="built">
                <Reveal>
                  <SectionHead n={num("built")} label={`What ${we} built`} title="The answer, built end to end." lead={p.solution} />
                </Reveal>
                {moreShots.length === 1 && (
                  <Reveal>
                    <Stage src={moreShots[0]} alt={`${title} screen`} tint={tint} sizes="(min-width: 1024px) 820px, 90vw" />
                  </Reveal>
                )}
                {moreShots.length > 1 && (
                  <Reveal>
                    <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
                      {moreShots.map((src, i) => (
                        <li key={src} className="w-[85%] shrink-0 snap-start sm:w-auto">
                          <Stage src={src} alt={`${title} screen ${i + 1}`} tint={tint} sizes="(min-width: 1024px) 420px, 80vw" />
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </section>
            )}

            {/* Key deliveries */}
            {deliveries.length > 0 && (
              <section id="deliveries">
                <Reveal>
                  <SectionHead n={num("deliveries")} label="Key deliveries" title="What it can do." />
                </Reveal>
                <Reveal>
                  <DeliveryList items={deliveries} />
                </Reveal>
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
                    lead="The main colors pulled from the interface, and the tools behind it."
                  />
                </Reveal>
                {palette.length > 0 && (
                  <Reveal className="mb-10 sm:mb-12">
                    <div className="flex h-16 overflow-hidden rounded-[18px] ring-1 ring-black/10 sm:h-24 sm:rounded-[22px]">
                      {palette.map((c) => (
                        <span key={c} className="flex-1" style={{ background: c }} />
                      ))}
                    </div>
                    <ul className="mt-3 flex">
                      {palette.map((c) => (
                        <li key={c} className="min-w-0 flex-1 pr-1 font-mono text-[11px] uppercase text-muted sm:text-[12px]">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
                <Reveal>
                  <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Built with</p>
                  <TechStack stack={p.stack} />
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
                  <figure className="rounded-[24px] bg-surface-low p-6 sm:rounded-[28px] sm:p-10">
                    <Quote className="mb-4 h-7 w-7 text-leaf" aria-hidden="true" />
                    <blockquote className="mb-6 text-[17px] leading-relaxed sm:text-[19px]">&ldquo;{feedback.quote}&rdquo;</blockquote>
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
                    <p className="mb-6 flex items-start gap-3 rounded-[20px] bg-tint-sand p-5 text-[16px] leading-relaxed sm:mb-8 sm:rounded-[24px] sm:p-7 sm:text-[17px]">
                      <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden="true" />
                      {p.funFact}
                    </p>
                  </Reveal>
                )}
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {websiteLink}
                  {codeLink}
                  <Link href="/contact" className={`${pill} border border-outline bg-surface hover:border-leaf hover:text-leaf-deep`}>
                    Ask about this project
                  </Link>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* More work */}
      <section className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="border-t border-outline py-12 sm:py-16">
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
            <div className="min-w-0">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Explore the work</p>
              <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] sm:text-[36px]">More from Joshua.</h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-graphite px-4 text-[13px] font-medium text-paper transition hover:bg-leaf-deep sm:h-11 sm:px-5 sm:text-[14px]"
            >
              Full portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <Reveal>
            <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0">
              {more.map((proj) => (
                <li key={proj.id} className="w-[84%] shrink-0 snap-start md:w-auto">
                  <ProjectCard project={proj} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ContactCta eyebrow="Get in touch" title="What's next?" />
    </main>
  );
}
