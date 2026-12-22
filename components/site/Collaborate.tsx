import { ArrowUpRight, Check, Quote } from "lucide-react";
import { collaborate } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { Reveal } from "./Reveal";
import { RibbedShape } from "./RibbedShape";

const TONE = {
  green: { card: "bg-tint-mint", check: "bg-leaf", button: "hover:bg-leaf-deep", line: "border-leaf/15" },
  blue: { card: "bg-tint-blue", check: "bg-sky-deep", button: "hover:bg-sky-deep", line: "border-sky-deep/10" },
} as const;

export function Collaborate() {
  const t = testimonials[0];

  return (
    <section id="collaborate" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Reveal>
        <h2 className="mb-10 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px] lg:mb-12">
          Ways to work together
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {collaborate.map((c, i) => (
          <Reveal key={c.eyebrow} delay={i * 0.1} className="h-full">
            <article className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 ${TONE[c.tone].card}`}>
              <div className="pointer-events-none absolute right-3 top-3 origin-top-right scale-[0.72] sm:right-6 sm:top-6 sm:scale-100">
                <RibbedShape variant={c.shape} tone={c.tone} size={150} />
              </div>
              <div className="relative mb-6 pr-28 sm:pr-40">
                <p className="text-[15px] font-medium">{c.eyebrow}</p>
                <p className="mt-2 font-head text-[44px] font-semibold leading-none tracking-[-0.035em] sm:text-[52px]">
                  {c.big}
                  <span className="ml-1.5 align-middle font-ui text-[14px] font-normal tracking-normal text-muted">
                    {c.unit}
                  </span>
                </p>
              </div>
              <p className={`relative mb-7 border-b pb-7 text-[15px] leading-relaxed text-muted sm:pr-28 ${TONE[c.tone].line}`}>{c.body}</p>
              <p className="mb-3 text-[14px] font-semibold">{c.listTitle}</p>
              <ul className="mb-8 space-y-2.5">
                {c.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px]">
                    <span className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-white ${TONE[c.tone].check}`}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mb-5 mt-auto text-[13px] text-muted">{c.footnote}</p>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className={`relative flex items-center justify-between rounded-full bg-graphite px-6 py-3.5 text-[14px] font-medium text-paper transition active:scale-[0.98] ${TONE[c.tone].button}`}
              >
                {c.cta} <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      {t && (
        <Reveal delay={0.1}>
          <figure className="mt-6 flex flex-col gap-6 rounded-[28px] border border-outline bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
            <Quote className="h-8 w-8 shrink-0 text-leaf" />
            <blockquote className="flex-1 text-[17px] leading-relaxed sm:text-[19px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="shrink-0 sm:w-56 sm:border-l sm:border-outline sm:pl-6">
              <p className="text-[14px] font-semibold">{t.author}</p>
              <p className="text-[13px] text-muted">{t.organization}</p>
              {t.metric && (
                <p className="mt-2 inline-flex rounded-full bg-leaf-soft px-3 py-1 text-[12px] font-semibold text-leaf-deep">
                  {t.metric}
                </p>
              )}
            </figcaption>
          </figure>
        </Reveal>
      )}
    </section>
  );
}
