"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState, type ComponentType } from "react";
import type { Project } from "@/types";
import { Shot } from "@/components/site/Shot";
import { motionBrands, type MotionBrand } from "./brands";
import { Clock, Track } from "./primitives";
import { scenes } from "./scenes";

/** Every scene is drawn on this fixed canvas, then scaled to fit its box. */
const W = 640;
const H = 400;
const BAR = 30;

export type SceneProps = { b: MotionBrand };
export type Scene = ComponentType<SceneProps>;

/**
 * A 10-second UI motion for a project, used in place of its screenshot.
 * Plays while on screen (restarting from the brand intro each time it comes back), loops every
 * 10 seconds, and stops off screen. Visitors who prefer
 * reduced motion get the real screenshot instead.
 *
 * Give it a box with a size (e.g. an absolutely positioned area), like `<Shot fit>`.
 */
export function ProjectMotion({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const b = motionBrands[project.id];
  const SceneView = scenes[project.id];
  const reduce = useReducedMotion();
  const title = project.title.replace("\n", " ");

  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.3 });
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / W, height / H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!b || !SceneView || reduce) {
    return <Shot fit src={project.image} alt={`${title} preview`} sizes={sizes} priority={priority} />;
  }

  return (
    <div
      ref={box}
      role="img"
      aria-label={`${title}: animated preview of the app`}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="relative shrink-0"
        style={{ width: W, height: H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {inView ? (
          <Clock>
            <Window b={b} title={title} tagline={project.tagline} Scene={SceneView} />
          </Clock>
        ) : (
          <Window b={b} title={title} tagline={project.tagline} still />
        )}
      </div>
    </div>
  );
}

/**
 * The app window. It opens as a brand card (icon, name, tagline), then the card
 * melts away to reveal the app running inside, and finally fades out to loop.
 */
function Window({
  b,
  title,
  tagline,
  Scene,
  still,
}: {
  b: MotionBrand;
  title: string;
  tagline?: string;
  Scene?: Scene;
  still?: boolean;
}) {
  const Icon = b.icon;
  const frame = still
    ? [[0, { opacity: 1, scale: 1, y: 0 }] as const]
    : ([
        [0, { opacity: 0, scale: 0.94, y: 14 }],
        [0.5, { opacity: 1, scale: 1, y: 0 }],
        [9.35, { opacity: 1, scale: 1, y: 0 }],
        [9.9, { opacity: 0, scale: 0.97, y: -6 }],
      ] as const);

  return (
    <Track
      frames={[...frame]}
      className="absolute inset-0 overflow-hidden rounded-[18px] bg-white shadow-[0_24px_60px_-22px_rgba(17,21,20,0.45)] ring-1 ring-black/5"
    >
      <Chrome b={b} title={title} />
      <div className="absolute inset-x-0 bottom-0 overflow-hidden font-ui" style={{ top: BAR, color: "#1b1f1d" }}>
        {Scene && <Scene b={b} />}
      </div>

      {/* Brand intro */}
      <Track
        frames={
          still
            ? [[0, { opacity: 1, scale: 1 }]]
            : [
                [0, { opacity: 1, scale: 1 }],
                [1.9, { opacity: 1, scale: 1 }],
                [2.45, { opacity: 0, scale: 1.06 }],
              ]
        }
        className="absolute inset-0 z-[60] flex flex-col items-center justify-center text-center"
        style={{ background: b.brand, color: b.onBrand }}
      >
        <Track
          frames={
            still
              ? [[0, { opacity: 1, scale: 1, rotate: 0 }]]
              : [
                  [0.15, { opacity: 0, scale: 0.5, rotate: -12 }],
                  [0.75, { opacity: 1, scale: 1, rotate: 0 }],
                ]
          }
          className="mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-[22px]"
          style={{ background: `color-mix(in srgb, ${b.onBrand} 14%, transparent)` }}
        >
          <Icon size={38} strokeWidth={1.6} />
        </Track>
        <Track
          frames={still ? [[0, { opacity: 1, y: 0 }]] : [[0.4, { opacity: 0, y: 16 }], [1, { opacity: 1, y: 0 }]]}
          className="max-w-[520px] px-6 font-head text-[34px] font-semibold leading-[1.05] tracking-[-0.03em]"
        >
          {title}
        </Track>
        {tagline && (
          <Track
            frames={still ? [[0, { opacity: 0.7, y: 0 }]] : [[0.65, { opacity: 0, y: 12 }], [1.25, { opacity: 0.7, y: 0 }]]}
            className="mt-3 text-[15px]"
          >
            {tagline}
          </Track>
        )}
      </Track>
    </Track>
  );
}

/** Browser bar for web apps; a toolkit-flavoured title bar for desktop apps. */
function Chrome({ b, title }: { b: MotionBrand; title: string }) {
  const Icon = b.icon;
  if (b.chrome === "browser") {
    return (
      <div className="absolute inset-x-0 top-0 flex items-center gap-3 border-b border-black/5 bg-[#f3f4f3] px-3" style={{ height: BAR }}>
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-[19px] w-[300px] items-center justify-center gap-1.5 rounded-md bg-white text-[10px] text-[#5b625e] ring-1 ring-black/5">
          <svg width="8" height="9" viewBox="0 0 8 9" aria-hidden="true">
            <rect x="0.5" y="3.8" width="7" height="4.7" rx="1" fill="#7b847f" />
            <path d="M2 4V2.6a2 2 0 0 1 4 0V4" stroke="#7b847f" fill="none" />
          </svg>
          {b.bar}
        </div>
        <div className="w-[42px]" />
      </div>
    );
  }

  const styles = {
    avalonia: { bg: b.brand, fg: "#dfe6f2" },
    swing: { bg: "#e9e9ec", fg: "#2a2c30" },
    winforms: { bg: "#ffffff", fg: "#1f2328" },
  }[b.chrome];

  return (
    <div
      className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-black/10 pl-3 text-[11px]"
      style={{ height: BAR, background: styles.bg, color: styles.fg }}
    >
      <div className="flex items-center gap-2">
        <Icon size={13} strokeWidth={2} />
        <span className="font-medium">{b.bar || title}</span>
      </div>
      <div className="flex h-full items-stretch">
        {["—", "▢", "✕"].map((g) => (
          <span key={g} className="flex w-[38px] items-center justify-center text-[11px] opacity-70">
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
