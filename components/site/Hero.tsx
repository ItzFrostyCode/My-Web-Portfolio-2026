import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { WaveHeadline } from "./WaveHeadline";

/**
 * Home hero: who Joshua is, two clear actions, and his photo.
 * Entrances are CSS (rise-in / fade-in) so they play from first paint, without waiting for JS.
 */
export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-16">
      {/* Phones: stacked. Tablet and up: text and photo side by side, so there's no empty space on the right. */}
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
        <div className="md:col-span-7 lg:col-span-6">
          <p className="rise-in mb-6 flex items-center gap-2 text-[14px] font-medium text-muted">
            <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
            <span>
              Full-stack developer &amp; UI/UX designer<span className="hidden sm:inline"> in Davao City</span>
            </span>
          </p>

          <WaveHeadline
            className="mb-6 text-[44px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[60px] md:text-[46px] lg:text-[54px] xl:text-[68px]"
            lines={[{ text: "Simple systems," }, { text: "built with care.", className: "text-leaf", hover: true }]}
          />

          <p
            className="rise-in text-pretty mb-9 max-w-[30rem] text-[17px] leading-[1.6] text-muted"
            style={{ "--d": "0.3s" } as React.CSSProperties}
          >
            Hi, I&apos;m Joshua! I build clean, reliable websites and management systems for schools, churches, and
            small businesses, so everyday work gets easier.
          </p>

          <div className="rise-in flex flex-wrap items-center gap-3" style={{ "--d": "0.4s" } as React.CSSProperties}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-3.5 text-[15px] font-medium text-paper transition hover:bg-leaf-deep active:scale-95"
            >
              See my work <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-outline bg-surface px-6 py-3.5 text-[15px] font-medium transition hover:border-leaf hover:text-leaf-deep"
            >
              Contact me
            </Link>
          </div>
        </div>

        <div className="fade-in md:col-span-5 lg:col-span-6" style={{ "--d": "0.15s" } as React.CSSProperties}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-surface-low md:aspect-[4/5] lg:aspect-[4/3] lg:rounded-[32px]">
            <SmartImage
              src="/media/hero-joshua.jpg"
              alt="Joshua working on his laptop at his desk"
              fill
              priority
              sizes="(min-width: 1200px) 540px, (min-width: 1024px) 46vw, (min-width: 768px) 40vw, 92vw"
              className="object-cover md:object-[35%_center] lg:object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
