import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { overview, services } from "@/content/site";
import { servicePages } from "@/content/service-pages";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "./Reveal";
import { CarouselButtons } from "./CarouselButtons";

/**
 * The four service cards. On the Services page it's "01 · Overview";
 * on Home (`home`) it's a preview with a link to the full Services page.
 */
export function Services({ home = false }: { home?: boolean }) {
  // Same short line as the header's Services dropdown, so both say the same thing (and stay 2 lines).
  const shortOf = (slug: string) => servicePages.find((p) => p.slug === slug)?.short;
  const listId = home ? "home-service-cards" : "service-cards";

  return (
    <section id="services" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Reveal className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-leaf">
            {home ? "Services" : "01 · Overview"}
          </p>
          <h2 className="text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
            {overview.heading}
          </h2>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-6 lg:pb-2 lg:pl-12">
          <p className="text-pretty text-[16px] leading-relaxed text-muted">{overview.intro}</p>
          {home && (
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 border-b border-graphite pb-1 text-[14px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
            >
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </Reveal>

      {/* Phones (<600px): one column, 4 cards stacked.
          Tablets (600–1279px): one swipeable row that snaps card by card, with arrow buttons.
          Desktop (1280px+): all 4 in one row. */}
      <Reveal>
        <ul
          id={listId}
          className="no-scrollbar grid grid-cols-1 gap-5 min-[600px]:-mx-6 min-[600px]:flex min-[600px]:snap-x min-[600px]:snap-mandatory min-[600px]:scroll-px-6 min-[600px]:overflow-x-auto min-[600px]:px-6 min-[600px]:pb-2 lg:-mx-10 lg:scroll-px-10 lg:px-10 xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0 xl:pb-0"
        >
          {services.map((s) => (
            <li key={s.title} className="min-w-0 min-[600px]:w-[300px] min-[600px]:shrink-0 min-[600px]:snap-start xl:w-auto">
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-leaf hover:shadow-[0_24px_50px_-28px_rgba(17,21,20,0.35)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-outline">
                  <SmartImage
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 270px, (min-width: 600px) 300px, 90vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] dark:brightness-[0.86]"
                  />
                </div>
                <div className="flex-1 p-6">
                  <h3 className="mb-2 text-[20px] font-medium tracking-[-0.02em] xl:text-[18px]">
                    {s.title}
                  </h3>
                  <p className="line-clamp-2 text-[15px] leading-relaxed text-muted xl:text-[14px]">
                    {shortOf(s.slug) ?? s.body}
                  </p>
                </div>
                <span className="mx-6 mb-6 inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors group-hover:text-leaf-deep">
                  Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <CarouselButtons targetId={listId} label="service" className="mt-5 hidden justify-end min-[600px]:flex xl:hidden" />
      </Reveal>
    </section>
  );
}
