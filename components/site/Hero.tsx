"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { imageMeta } from "@/content/image-meta";
import { LiquidGradient } from "./LiquidGradient";
import { WaveHeadline } from "./WaveHeadline";
import { MagnifyLens } from "./MagnifyLens";
import { scrollToSection } from "@/lib/scroll";

const REEL = [
  { name: "SUTURA", id: "sutura", image: "/media/projects/sutura-cover.jpg", url: "SUTURA · Tailoring shop tracker" },
  { name: "SSC STI College Davao", id: "ssc-sti-college-davao", image: "/media/projects/ssc-sti-college-davao.jpg", url: "sscsticollegedavao.vercel.app" },
  { name: "Financial Advisor", id: "tobbie-llenado-financial-advisor", image: "/media/projects/tobbie-llenado-financial-advisor.jpg", url: "Financial Advisor · Client website" },
  { name: "VCCC Management System", id: "vccc-management-system", image: "/media/projects/vccc-management-system.jpg", url: "VCCC · Ministry management system" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** width ÷ height of a screenshot, from the generated image metadata. */
function ratioOf(src: string) {
  const m = imageMeta[src];
  return m ? (m.width / m.height).toFixed(3) : "1.6";
}

/** Browser-style top bar shown above the screenshot (and inside the magnifier). */
function WindowBar({ url }: { url: string }) {
  return (
    <div className="flex h-9 items-center gap-1.5 border-b border-outline bg-surface px-4">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      <span className="mx-auto hidden truncate rounded-md bg-surface-low px-6 py-1 text-[11px] text-faint sm:block">{url}</span>
    </div>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  // Starts paused on SUTURA; visitors can press "Play motion" to cycle the projects.
  const [paused, setPaused] = useState(true);
  const [magnifying, setMagnifying] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLElement | null>(null);

  // Apple-style: the showcase frame eases open as you start scrolling.
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const windowY = useTransform(scrollYProgress, [0, 1], [40, 0]);

  useEffect(() => {
    if (paused || magnifying) return; // hold the slide while the lens is in use
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % REEL.length), 4200);
    return () => clearInterval(id);
  }, [paused, magnifying]);

  const current = REEL[index];

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20">
      {/* Entrance animations here are CSS (rise-in / fade-in), so they play from first paint
          instead of waiting for JavaScript — the hero shows up fast even on slow connections. */}
      <div className="rise-in mb-6 flex items-center gap-2">
        <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
        {/* Phones: the role only, kept on one line. Wider screens: the full label. */}
        <span className="whitespace-nowrap text-[min(3vw,12px)] font-semibold uppercase tracking-[0.05em] text-muted sm:hidden">
          Full-stack web developer &amp; UI/UX designer
        </span>
        <span className="hidden text-[12px] font-semibold uppercase tracking-[0.08em] text-muted sm:inline">
          BSIT student · Full-stack web developer &amp; UI/UX designer · Davao City
        </span>
      </div>

      <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:mb-14 lg:grid-cols-12 lg:gap-12">
        <WaveHeadline
          className="text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[56px] lg:col-span-7 lg:text-[76px]"
          lines={[{ text: "Simple systems," }, { text: "built with care.", className: "text-leaf", hover: true }]}
        />

        <div
          className="rise-in flex flex-col items-start gap-5 lg:col-span-5 lg:pb-2"
          style={{ "--d": "0.35s" } as React.CSSProperties}
        >
          <p className="text-pretty max-w-prose text-[17px] leading-[1.6] text-muted">
            Hi, I&apos;m Joshua! I build clean, reliable web applications that solve{" "}
            <span className="font-medium text-graphite">real-world problems</span> and make everyday work easier.
          </p>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("work");
            }}
            className="group inline-flex items-center gap-2 border-b border-graphite pb-1 text-[14px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
          >
            See my portfolio
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Showcase frame: live green liquid + a browser window cycling through real projects */}
      <motion.div
        ref={frameRef}
        style={{ scale, "--d": "0.3s" } as React.ComponentProps<typeof motion.div>["style"]}
        className="fade-in relative origin-top overflow-hidden rounded-[28px] sm:rounded-[32px]"
      >
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
          <MagnifyLens
            label={current.name}
            href={`/portfolio/${current.id}`}
            target={windowRef}
            onActiveChange={setMagnifying}
            magnified={
              <div className="h-full w-full overflow-hidden rounded-2xl bg-surface">
                <WindowBar url={current.url} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={current.image} alt="" className="block h-auto w-full" />
              </div>
            }
          >
            <LiquidGradient paused={paused} palette="pastel" />

            {/* Window sizes itself to each screenshot's real shape, so nothing gets cropped. */}
            <motion.div style={{ y: windowY, containerType: "size" }} className="absolute inset-0">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.image}
                  initial={{ opacity: 0, scale: 0.97, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.9, ease }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div
                    ref={(el) => {
                      if (el) windowRef.current = el;
                    }}
                    className="overflow-hidden rounded-2xl bg-surface shadow-[0_30px_80px_-24px_rgba(30,58,90,0.35)] ring-1 ring-black/5"
                    style={{ width: `min(88cqw, (84cqh - 36px) * ${ratioOf(current.image)})` }}
                  >
                    <WindowBar url={current.url} />
                    <SmartImage
                      src={current.image}
                      alt={`${current.name} screenshot`}
                      sizes="(min-width: 1200px) 860px, 88vw"
                      className="block h-auto w-full"
                      priority={index === 0}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </MagnifyLens>
        </div>
      </motion.div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-[13px] font-medium">
        <p className="text-muted">
          Joshua Wayman A. Arabejo <span className="mx-1.5 text-faint">/</span>
          <span className="text-graphite">Now showing · {current.name}</span>
        </p>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            {REEL.map((r, i) => (
              <span
                key={r.name}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-6 bg-leaf" : "w-1.5 bg-outline"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-leaf-deep"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? "Play motion" : "Pause motion"}
          </button>
          <span className="font-mono text-[12px] tabular-nums text-muted">2026</span>
        </div>
      </div>
    </section>
  );
}
