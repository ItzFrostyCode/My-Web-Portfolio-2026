import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { overview, services } from "@/content/site";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "./Reveal";

/** "01 · Overview" — four service illustration cards. */
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Reveal className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-leaf">01 · Overview</p>
          <h2 className="text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
            {overview.heading}
          </h2>
        </div>
        <p className="text-pretty text-[16px] leading-relaxed text-muted lg:col-span-6 lg:pb-2 lg:pl-12">
          {overview.intro}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className="h-full">
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-leaf hover:shadow-[0_24px_50px_-28px_rgba(17,21,20,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-outline">
                <SmartImage
                  src={s.image}
                  alt={`${s.title} illustration`}
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] dark:brightness-[0.86]"
                />
              </div>
              <div className="flex-1 p-6">
                <h3 className="mb-2 text-[20px] font-medium tracking-[-0.02em] lg:text-[18px]">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
              </div>
              <span className="mx-6 mb-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors group-hover:text-leaf-deep">
                Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
