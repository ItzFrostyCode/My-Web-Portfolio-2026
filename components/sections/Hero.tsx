import type { CSSProperties } from "react";
import Image from "next/image";
import {
  Braces,
  CodeXml,
  Component,
  LayoutDashboard,
  MousePointer2,
  Palette,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { KineticText } from "@/components/ui/KineticText";

/**
 * Icons orbiting the portrait. Positions are percentages of the hero so they hug the
 * edges on phones (clear of the face + the bottom dock) and spread out on wider screens.
 * `f` offsets the float animation so they don't all bob in sync.
 */
const ICONS: { Icon: LucideIcon; pos: string; f: string }[] = [
  { Icon: CodeXml, pos: "top-[8%] left-[5%] sm:left-[14%]", f: "-0s" },
  { Icon: Palette, pos: "top-[26%] right-[5%] sm:right-[15%]", f: "-1.5s" },
  { Icon: PenTool, pos: "top-[44%] left-[3%] sm:left-[7%]", f: "-3s" },
  { Icon: LayoutDashboard, pos: "top-[6%] right-[22%] hidden sm:flex sm:right-[24%]", f: "-4.5s" },
  { Icon: Smartphone, pos: "top-[62%] right-[3%] sm:top-[48%] sm:right-[8%]", f: "-2s" },
  { Icon: Braces, pos: "top-[66%] left-[9%] hidden sm:flex sm:left-[15%]", f: "-5s" },
  { Icon: MousePointer2, pos: "top-[70%] right-[16%] hidden lg:flex", f: "-3.5s" },
  { Icon: Component, pos: "top-[26%] left-[24%] hidden lg:flex", f: "-1s" },
];

/**
 * Hero: portrait banner, name, one-line role, and floating icons.
 * Server-rendered markup + CSS-only animations, so it is visible on first paint on any
 * connection. The banner is a single ~35 KB still (next/image serves AVIF/WebP).
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-5rem)] flex-col items-center justify-start overflow-hidden px-4 pb-28 pt-0 sm:px-6 md:pb-10"
    >
      <div className="hero-ambient absolute inset-0" aria-hidden />

      {/*
        Portrait. Shown at full brightness (no dark overlays) and never larger than its
        native 1280px, so it stays as sharp as the source allows. It sits in its own box
        above the text, so the name never covers the clothes or hands. Only the edges
        fade out, via a mask, to blend into the page.
      */}
      <div className="relative aspect-[3/4] min-h-[18rem] max-h-[calc(100svh_-_23rem)] w-full portrait:sm:max-w-xl sm:landscape:aspect-[101/50] sm:landscape:max-h-none sm:landscape:min-h-0 sm:landscape:max-w-[min(80rem,max(40rem,calc((100svh_-_14rem)*2.02)))]">
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 16%, #000 84%, transparent), linear-gradient(to bottom, #000 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent, #000 16%, #000 84%, transparent), linear-gradient(to bottom, #000 82%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        >
          <Image
            src="/media/hero-poster.jpg"
            alt="Joshua Wayman A. Arabejo"
            fill
            preload
            quality={90}
            sizes="(min-width: 640px) 1100px, 800px"
            className="origin-bottom scale-[1.2] object-cover object-[center_bottom] sm:landscape:scale-100"
          />
        </div>

        {/* Icons float around the portrait; positions are % of this box (wider on sm+). */}
        <div className="absolute inset-0 sm:landscape:-inset-x-[min(14%,calc((100vw_-_100%)/2_-_1rem))]">
          {ICONS.map(({ Icon, pos, f }, i) => (
            <span
              key={i}
              aria-hidden
              className={`hero-icon absolute items-center justify-center rounded-full border border-emerald-glow/25 bg-ink/50 text-emerald-glow backdrop-blur-sm h-10 w-10 sm:h-12 sm:w-12 ${
                pos.includes("hidden") ? "" : "flex"
              } ${pos}`}
              style={{ "--d": `${0.6 + i * 0.12}s`, "--f": f } as CSSProperties}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 my-auto -translate-y-6 flex flex-col items-center py-2 text-center sm:-translate-y-10">
        <KineticText
          text="JOSHUA WAYMAN A. ARABEJO"
          mobileBreakAfter={1}
          className="display justify-center text-[10vw] leading-[0.9] text-cream sm:text-[5.5vw] lg:text-[min(4.2vw,8svh)]"
        />
        <p
          className="rise-in mt-3 text-lg font-medium text-emerald-glow sm:mt-4 sm:text-xl"
          style={{ "--d": "1s" } as CSSProperties}
        >
          Frontend and UI/UX Designer
        </p>
        <p
          className="rise-in mt-2 max-w-xs text-balance text-sm font-normal text-cream sm:mt-2 sm:max-w-xl sm:text-lg"
          style={{ "--d": "1.2s" } as CSSProperties}
        >
          I build modern websites, SaaS products and web apps.
        </p>
      </div>
    </section>
  );
}
