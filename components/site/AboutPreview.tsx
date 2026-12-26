import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quickFacts, stats, story } from "@/content/about";
import { Eyebrow, Reveal } from "./Reveal";

/** Home's short "About me": the story in two lines, a few numbers, and a link to /about. */
export function AboutPreview() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow>About me</Eyebrow>
          <h2 className="mb-5 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
            I build projects end to end, from database to launch.
          </h2>
          <p className="text-pretty mb-7 max-w-[34rem] text-[16px] leading-relaxed text-muted">{story.main}</p>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 border-b border-graphite pb-1 text-[14px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
          >
            More about me <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-end gap-4 lg:col-span-6 lg:pl-6">
          <dl className="grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`rounded-[24px] p-5 sm:p-6 ${i === 0 ? "bg-tint-mint" : "bg-surface-low"}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-head text-[32px] font-semibold leading-none tracking-[-0.04em] sm:text-[44px]">
                  {s.value}
                </dd>
                <dd className="mt-2 text-[13px] leading-snug text-muted sm:text-[14px]">{s.label}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid grid-cols-1 divide-y divide-outline rounded-[24px] border border-outline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {quickFacts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-3 px-5 py-4 sm:block">
                <dt className="text-[13px] text-muted">{f.label}</dt>
                <dd className="text-[15px] font-medium sm:mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
