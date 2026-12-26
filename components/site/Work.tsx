import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { WorkCatalog } from "./WorkCatalog";

/** Home's portfolio preview: the first 4 project cards (filters live on /portfolio). */
export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Portfolio</span>
          </div>
          <h2 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">Things I&apos;ve built</h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
            Real projects for real people — a student council, a church, a financial advisor, and a few shops
            going digital.
          </p>
        </div>
        <Link
          href="/portfolio"
          className="inline-flex w-fit items-center gap-1.5 border-b border-graphite pb-1 text-[14px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
        >
          Full portfolio <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Reveal>
      <WorkCatalog limit={4} filters={false} />
    </section>
  );
}
