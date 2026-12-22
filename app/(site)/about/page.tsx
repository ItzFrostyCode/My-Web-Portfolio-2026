import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Eye, Flag, Quote } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal, Rise } from "@/components/site/Reveal";
import { StrengthTabs } from "@/components/site/StrengthTabs";
import { GitHubActivity } from "@/components/site/GitHubActivity";
import { ContactCta } from "@/components/site/ContactCta";
import { aboutIntro, hobbies, quickFacts, stats, story, toolkit } from "@/content/about";
import { contact } from "@/content/site";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { socials } from "@/content/socials";

export const metadata: Metadata = {
  title: "About — Joshua Arabejo",
  description:
    "Get to know Joshua Arabejo: a BSIT student and full-stack developer & UI/UX designer from Davao City who builds friendly websites and management systems.",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-leaf">{children}</p>;
}

export default function AboutPage() {
  const t = testimonials[0];
  const youtube = socials.find((s) => s.id === "youtube")?.href;

  return (
    <main>
      {/* Hero: who I am + workspace photo */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-10 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <Rise className="lg:col-span-5">
            <div className="flex flex-col justify-center rounded-[28px] bg-tint-mint p-6 sm:p-10">
              <div className="mb-5 flex items-center gap-2">
                <span className="status-dot h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-leaf-deep">About me</span>
              </div>
              <h1 className="mb-5 text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[60px]">
                Who I Am
              </h1>
              <p className="mb-8 max-w-md text-[16px] leading-relaxed text-muted sm:text-[17px]">{aboutIntro.lead}</p>
              <div className="flex flex-nowrap gap-2 sm:gap-3">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-graphite whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium text-paper transition hover:bg-leaf-deep"
                >
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={contact.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-surface whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium transition hover:border-leaf hover:text-leaf-deep"
                >
                  <Download className="h-4 w-4" /> <span className="sm:hidden">Resume</span><span className="hidden sm:inline">Download resume</span>
                </a>
              </div>
            </div>
          </Rise>
          <Rise delay={0.1} className="lg:col-span-7">
            {/* 16:9 box = the photo's own shape, so nothing is cropped */}
            <div className="relative aspect-video overflow-hidden rounded-[28px] bg-surface-low">
              <SmartImage
                src={aboutIntro.setup}
                alt="Joshua's workspace setup"
                fill
                priority
                sizes="(min-width: 1024px) 660px, 92vw"
                className="object-cover"
              />
            </div>
          </Rise>
        </div>
      </section>

      {/* My story */}
      <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px flex-1 bg-outline" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">My story</span>
          <span className="h-px flex-1 bg-outline" />
        </div>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="mb-5 text-[18px] leading-relaxed sm:text-[19px]">{story.main}</p>
            <p className="mb-8 text-[15px] leading-relaxed text-muted">{story.sub}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Flag, title: "My Goal", body: story.goal, tint: "bg-tint-blue text-sky-deep" },
                { icon: Eye, title: "My Approach", body: story.approach, tint: "bg-leaf-soft text-leaf-deep" },
              ].map(({ icon: Icon, title, body, tint }) => (
                <div key={title} className="rounded-3xl border border-outline bg-surface p-6">
                  <span className={`mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full ${tint}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mb-1.5 text-[17px] font-medium">{title}</h3>
                  <p className="text-[14px] leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Profile card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl border border-outline bg-surface p-7 text-center sm:p-8">
              <div className="relative mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full bg-tint-mint ring-4 ring-tint-mint">
                <SmartImage src={aboutIntro.photo} alt={aboutIntro.name} fill sizes="112px" className="object-cover" />
              </div>
              <p className="font-head text-[22px] font-semibold tracking-tight">{aboutIntro.short}</p>
              <p className="mb-6 text-[14px] text-muted">{aboutIntro.role}</p>
              <div className="mb-6 grid grid-cols-3 gap-2.5 border-t border-outline pt-6">
                {stats.map((s, i) => (
                  <div key={s.label} className={`rounded-2xl px-2 py-4 ${i === 0 ? "bg-tint-mint" : "bg-surface-low"}`}>
                    <p className="font-head text-[26px] font-semibold leading-none">{s.value}</p>
                    <p className="mt-1.5 text-[11.5px] font-medium leading-snug text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <dl className="space-y-2.5 text-left text-[14px]">
                {quickFacts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4">
                    <dt className="text-muted">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Status</dt>
                  <dd className="flex items-center gap-1.5 font-medium text-leaf-deep">
                    <span className="status-dot h-1.5 w-1.5 rounded-full bg-leaf" /> Open for work
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why work with me + toolkit */}
      <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <SectionLabel>How I collaborate</SectionLabel>
          <h2 className="mb-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
            Why Work With Me
          </h2>
          <p className="text-[15px] leading-relaxed text-muted">
            Simple communication, early drafts, and real openness to feedback — at every step.
          </p>
        </Reveal>
        <Reveal>
          <StrengthTabs />
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="mb-6 text-[22px] font-medium tracking-[-0.02em]">My toolkit</h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {toolkit.map((group) => (
              <div key={group.title} className="rounded-3xl border border-outline bg-surface p-6">
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{group.title}</p>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-full border border-outline bg-paper py-1.5 pl-2 pr-3 text-[13px] font-medium"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.icon} alt="" width={16} height={16} loading="lazy" className="h-4 w-4" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-6">
          <GitHubActivity />
        </Reveal>
      </section>

      {/* Projects & collaborations */}
      <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-14 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-sm">
            <h2 className="text-[26px] font-medium tracking-[-0.02em]">Projects &amp; Collaborations</h2>
            <p className="mt-1 text-[14px] text-muted">
              Client work, school systems, and my own builds — tap one to see how it works.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:max-w-[640px] lg:justify-end">
            {projects.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/portfolio/${p.id}`}
                  className="inline-flex rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-medium transition hover:border-leaf hover:bg-leaf-soft hover:text-leaf-deep"
                >
                  {p.title.replace("\n", " ")}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Feedback */}
      {t && (
        <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:order-2 lg:col-span-5">
              <SectionLabel>Feedback</SectionLabel>
              <h2 className="mb-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                What people say.
              </h2>
              <p className="text-[15px] leading-relaxed text-muted">
                Honest words from the people I&apos;ve built for.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:order-1 lg:col-span-7">
              <figure className="rounded-3xl border border-outline bg-surface p-7 sm:p-9">
                <Quote className="mb-5 h-8 w-8 text-leaf" />
                <blockquote className="mb-6 text-[17px] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-outline pt-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-leaf-soft text-[13px] font-semibold text-leaf-deep">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold">{t.author}</span>
                    <span className="block text-[13px] text-muted">
                      {t.organization}
                      {t.metric ? ` · ${t.metric}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      {/* Beyond code */}
      <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-14 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-sm">
            <h2 className="text-[26px] font-medium tracking-[-0.02em]">Beyond code</h2>
            <p className="mt-1 text-[14px] text-muted">
              Gaming, music, coffee, movies — and usually a drum nearby.
              {youtube && (
                <>
                  {" "}
                  <a href={youtube} target="_blank" rel="noreferrer" className="font-medium text-leaf-deep underline-offset-2 hover:underline">
                    Watch me drum
                  </a>
                </>
              )}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {hobbies.map((h) => (
              <li
                key={h.label}
                className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-medium"
              >
                <span aria-hidden="true">{h.emoji}</span>
                {h.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <ContactCta eyebrow="Open for projects & internships" title="Have an idea or project in mind?" compact />
    </main>
  );
}
