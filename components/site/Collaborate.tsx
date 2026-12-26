import { ArrowUpRight, Check } from "lucide-react";
import { collaborate } from "@/content/site";
import { Reveal } from "./Reveal";
import { RibbedShape } from "./RibbedShape";
import { TestimonialQuote } from "./TestimonialQuote";

const TONE = {
  green: { card: "bg-tint-mint", check: "bg-leaf", button: "hover:bg-leaf-deep", line: "border-leaf/15" },
  blue: { card: "bg-tint-blue", check: "bg-sky-deep", button: "hover:bg-sky-deep", line: "border-sky-deep/10" },
} as const;

export function Collaborate() {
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
              {/* Text on the left, 3D shape on the right — side by side, so they never overlap.
                  The shape box and the big word shrink together on narrow cards. */}
              <div className="relative mb-6 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[15px] font-medium">{c.eyebrow}</p>
                  <p className="mt-2 font-head text-[34px] font-semibold leading-none tracking-[-0.035em] sm:text-[52px] md:text-[44px] lg:text-[52px]">
                    {c.big}
                    <span className="ml-1.5 inline-block whitespace-nowrap align-middle font-ui text-[14px] font-normal tracking-normal text-muted">
                      {c.unit}
                    </span>
                  </p>
                </div>
                <div className="pointer-events-none relative h-[84px] w-[84px] shrink-0 sm:h-[150px] sm:w-[150px] md:h-[96px] md:w-[96px] lg:h-[120px] lg:w-[120px] xl:h-[150px] xl:w-[150px]">
                  <div className="absolute left-0 top-0 origin-top-left scale-[0.56] sm:scale-100 md:scale-[0.64] lg:scale-[0.8] xl:scale-100">
                    <RibbedShape variant={c.shape} tone={c.tone} size={150} />
                  </div>
                </div>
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

      <Reveal delay={0.1}>
        <TestimonialQuote className="mt-6" />
      </Reveal>
    </section>
  );
}
