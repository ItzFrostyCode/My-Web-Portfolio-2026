import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ClipboardList, Compass, Eye } from "lucide-react";
import { getServicePage, servicePages } from "@/content/service-pages";
import { projects } from "@/content/projects";
import { workMeta } from "@/content/site";
import { Reveal, Rise } from "@/components/site/Reveal";
import { LiquidGradient } from "@/components/site/LiquidGradient";
import { Shot } from "@/components/site/Shot";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { ContactCta } from "@/components/site/ContactCta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  return { title: `${s.title} — Joshua Arabejo`, description: s.heroIntro };
}

/** Big faded number behind a section heading, like "01". */
function Numbered({ n, lead, highlight, center = false }: { n: string; lead: string; highlight: string; center?: boolean }) {
  return (
    <div className={`relative ${center ? "mx-auto w-fit text-center" : ""}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 select-none font-head text-[96px] font-bold leading-none text-leaf/10 sm:-top-12 sm:text-[120px] ${
          center ? "left-1/2 -translate-x-1/2" : "-left-2"
        }`}
      >
        {n}
      </span>
      <h2 className="relative text-[23px] font-semibold leading-[1.18] tracking-[-0.03em] min-[400px]:text-[26px] sm:text-balance sm:text-[42px]">
        {lead} <span className="text-leaf">{highlight}</span>
      </h2>
    </div>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();

  const related = s.related.map((id) => projects.find((p) => p.id === id)).filter((p) => p !== undefined);
  const others = servicePages.filter((x) => x.slug !== s.slug);

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-6 pb-10 pt-8 lg:px-10 lg:pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[13px] text-muted">
          <Link href="/services" className="hover:text-leaf-deep">Services</Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-graphite">{s.title}</span>
        </nav>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Rise className="lg:col-span-6">
            <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf text-white shadow-[0_12px_30px_-12px_rgba(22,163,74,0.7)]">
              <ServiceIcon name={s.icon} className="h-7 w-7" />
            </span>
            <h1 className="mb-5 text-balance text-[42px] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[64px]">
              {s.title}
            </h1>
            <p className="mb-8 max-w-lg text-[17px] leading-relaxed text-muted">{s.heroIntro}</p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-graphite whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium text-paper transition hover:bg-leaf-deep"
              >
                Get a free quote <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#packages"
                className="inline-flex items-center rounded-full border border-outline bg-surface whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium transition hover:border-leaf hover:text-leaf-deep"
              >
                See packages
              </a>
            </div>
          </Rise>
          <Rise delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
              <LiquidGradient palette="pastel" />
              <div className="absolute inset-[6%]">
                <Shot fit src={s.heroImage} alt={`${s.title} example`} sizes="(min-width: 1024px) 560px, 90vw" priority className="dark:brightness-[0.86]" />
              </div>
            </div>
          </Rise>
        </div>

        {/* Section tabs */}
        <nav aria-label="On this page" className="mt-14 grid grid-cols-3 gap-1 sm:flex sm:items-center sm:justify-center sm:gap-4">
          <span className="hidden h-px flex-1 bg-outline sm:block" />
          {[
            { href: "#overview", label: "Overview", Icon: Eye },
            { href: "#approach", label: "Approach", Icon: Compass },
            { href: "#packages", label: "Get quoted", Icon: ClipboardList },
          ].map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-w-0 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-[12.5px] font-medium text-muted transition-colors hover:bg-leaf-soft hover:text-leaf-deep sm:gap-2 sm:px-4 sm:text-[14px]"
            >
              <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" /> {label}
            </a>
          ))}
          <span className="hidden h-px flex-1 bg-outline sm:block" />
        </nav>
      </section>

      {/* 01 Why */}
      <section id="overview" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10 lg:py-24">
        <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Numbered n="01" lead={s.why.lead} highlight={s.why.highlight} />
          <p className="text-[17px] leading-relaxed text-muted">{s.why.body}</p>
        </Reveal>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 lg:px-10 lg:pb-24">
        <Reveal className="mb-16 text-center">
          <h2 className="text-[30px] font-semibold tracking-[-0.03em] sm:text-[42px]">
            Why work <span className="text-leaf">with me</span>
          </h2>
          <p className="mt-3 text-[15px] text-muted">Real reasons, backed by real projects.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {s.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08} className="h-full">
              <div className="group relative h-full rounded-3xl border border-outline bg-surface px-6 pb-7 pt-12 text-center transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(17,21,20,0.35)]">
                <span className="absolute -top-8 left-1/2 inline-flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-leaf text-white shadow-[0_12px_28px_-10px_rgba(22,163,74,0.7)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
                  <ServiceIcon name={b.icon} className="h-7 w-7" />
                </span>
                <h3 className="mb-2 text-[18px] font-semibold">{b.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 Process */}
      <section id="approach" className="border-y border-outline bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10 lg:py-24">
          <Reveal className="mb-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Numbered n="02" lead="How I'll build your" highlight={s.title.toLowerCase()} />
            <p className="text-[17px] leading-relaxed text-muted">{s.processIntro}</p>
          </Reveal>
          <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[52px] hidden h-px bg-outline md:block" />
            {s.steps.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <Reveal delay={i * 0.08}>
                  <span aria-hidden="true" className="block font-head text-[72px] font-bold leading-none text-leaf/15">
                    0{i + 1}
                  </span>
                  <span className="absolute left-1/2 top-[40px] z-10 h-6 w-6 -translate-x-1/2 rounded-full border-4 border-surface bg-leaf shadow-[0_0_0_4px_rgba(22,163,74,0.15)]" />
                  <h3 className="mb-2 mt-4 text-[17px] font-semibold text-leaf-deep">{step.title}</h3>
                  <p className="mx-auto max-w-[240px] text-[14px] leading-relaxed text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 Packages */}
      <section id="packages" className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10 lg:py-24">
        <Reveal className="mb-14">
          <Numbered n="03" lead="Simple packages +" highlight={`${s.inclusions.length} included extras`} center />
        </Reveal>

        <Reveal>
          <ul className="mb-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {s.inclusions.map((inc) => (
              <li key={inc.label} className="flex flex-col items-center gap-3 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-outline bg-surface text-leaf-deep">
                  <ServiceIcon name={inc.icon} className="h-6 w-6" />
                </span>
                <span className="text-[13.5px] leading-snug text-muted">{inc.label}</span>
                <span className="rounded-full bg-leaf-soft px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-leaf-deep">
                  Included
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {s.packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={`flex h-full flex-col rounded-3xl p-7 sm:p-8 ${
                  p.featured ? "border-2 border-leaf bg-tint-mint" : "border border-outline bg-surface"
                }`}
              >
                <span
                  className={`mb-5 w-fit rounded-full px-3 py-1 text-[12px] font-semibold ${
                    p.featured ? "bg-leaf text-white" : "bg-surface-low text-muted"
                  }`}
                >
                  {p.badge}
                </span>
                <h3 className="mb-1 text-[22px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                <p className="mb-5 text-[14px] leading-relaxed text-muted">{p.forWho}</p>
                <p className="mb-1 font-head text-[30px] font-semibold tracking-[-0.03em]">{p.price ?? "Custom quote"}</p>
                <p className="mb-6 text-[13px] text-muted">{p.timeline ?? "Timeline depends on scope"}</p>
                <ul className="mb-8 space-y-2.5 border-t border-outline pt-6">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px]">
                      <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-auto flex items-center justify-between rounded-full px-6 py-3.5 text-[14px] font-medium transition ${
                    p.featured ? "bg-graphite text-paper hover:bg-leaf-deep" : "border border-outline bg-surface hover:border-leaf hover:text-leaf-deep"
                  }`}
                >
                  Ask about {p.name.toLowerCase()} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[14px] leading-relaxed text-muted">
            I&apos;m a student developer working solo, so I only take a few projects at a time — that way each one
            gets my full attention. Prices depend on your needs, so let&apos;s chat and I&apos;ll give you an honest
            quote.
          </p>
        </Reveal>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-20">
          <Reveal className="mb-8 flex items-end justify-between gap-6">
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[36px]">See it in action</h2>
            <Link href="/portfolio" className="text-[14px] font-medium text-leaf-deep hover:underline">
              Full portfolio →
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <Link href={`/portfolio/${p.id}`} className="group block">
                  <div className={`relative mb-4 aspect-[4/3] overflow-hidden rounded-3xl ${workMeta[p.id]?.tint ?? "bg-surface-low"}`}>
                    <div className="absolute inset-[5%] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                      <Shot fit src={p.image} alt={`${p.title.replace("\n", " ")} preview`} sizes="(min-width: 1024px) 420px, 92vw" />
                    </div>
                  </div>
                  <h3 className="text-[19px] font-semibold">{p.title.replace("\n", " ")}</h3>
                  <p className="text-[14px] text-muted">{workMeta[p.id]?.tag ?? p.subtitle}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="mx-auto max-w-[1200px] px-6 pb-6 lg:px-10">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Other services</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-outline bg-surface p-4 transition-colors hover:border-leaf hover:bg-leaf-soft"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-soft text-leaf-deep transition-colors group-hover:bg-leaf group-hover:text-white">
                <ServiceIcon name={o.icon} className="h-5 w-5" />
              </span>
              <span className="text-[15px] font-medium">{o.title}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-faint group-hover:text-leaf-deep" />
            </Link>
          ))}
        </div>
      </section>

      <ContactCta eyebrow="Free quote · No pressure" title={`${s.cta.lead} ${s.cta.highlight}`} compact />
    </main>
  );
}
