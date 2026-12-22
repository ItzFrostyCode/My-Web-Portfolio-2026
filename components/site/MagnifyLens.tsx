"use client";

import { useRef, useState, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * A round magnifying lens that follows the mouse anywhere inside its area (the card).
 * - The area clips the lens, so it never spills past the card's edge.
 * - Inside the lens, `magnified` (a copy of the `target` element, e.g. the screenshot window)
 *   is shown enlarged, lined up with the real one; elsewhere the lens is a soft glass.
 * - A label pill sits under the lens and is kept fully inside the card.
 * - The whole area links to `href`. Mouse/trackpad only.
 */
export function MagnifyLens({
  label,
  href,
  target,
  magnified,
  zoom = 2,
  children,
  onActiveChange,
}: {
  label: string;
  href: string;
  target: RefObject<HTMLElement | null>;
  magnified: ReactNode;
  zoom?: number;
  children: ReactNode;
  onActiveChange?: (active: boolean) => void;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  // The enlarged copy (a full-size image) is only mounted once a mouse first hovers,
  // so phones and tablets never download it.
  const [armed, setArmed] = useState(false);

  const canUse = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setOn = (on: boolean) => {
    setActive(on);
    onActiveChange?.(on);
  };

  const move = (e: React.PointerEvent) => {
    const area = areaRef.current;
    const lens = lensRef.current;
    const scene = sceneRef.current;
    const copy = copyRef.current;
    if (!area || !lens || !scene || !copy) return;
    const r = area.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const size = Math.max(130, Math.min(200, r.width * 0.2));

    // Lens centred on the cursor; the card's overflow clips it at the edges.
    lens.style.width = `${size}px`;
    lens.style.height = `${size}px`;
    lens.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;

    // Enlarged copy of the target, lined up so the point under the cursor sits at the lens centre.
    const t = target.current?.getBoundingClientRect();
    if (t) {
      copy.style.left = `${t.left - r.left}px`;
      copy.style.top = `${t.top - r.top}px`;
      copy.style.width = `${t.width}px`;
      copy.style.height = `${t.height}px`;
    }
    scene.style.width = `${r.width}px`;
    scene.style.height = `${r.height}px`;
    scene.style.transform = `translate(${size / 2 - x * zoom}px, ${size / 2 - y * zoom}px) scale(${zoom})`;

    // Pill under the lens, always fully inside the card.
    const pill = pillRef.current;
    if (pill) {
      const pw = pill.offsetWidth;
      const ph = pill.offsetHeight;
      const pLeft = Math.max(12, Math.min(x - pw / 2, r.width - pw - 12));
      const pTop = Math.max(12, Math.min(y + size / 2 - ph * 0.4, r.height - ph - 12));
      pill.style.transform = `translate3d(${pLeft}px, ${pTop}px, 0)`;
    }
  };

  return (
    <div
      ref={areaRef}
      className="relative h-full w-full"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || !canUse()) return;
        setArmed(true);
        setOn(true);
        move(e);
      }}
      onPointerMove={(e) => active && move(e)}
      onPointerLeave={() => active && setOn(false)}
      style={{ cursor: active ? "none" : undefined }}
    >
      {children}
      <Link href={href} aria-label={`Open ${label}`} className="absolute inset-0 z-10" />

      <div
        ref={lensRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-full bg-white/25 shadow-[0_22px_50px_-14px_rgba(17,21,20,0.45)] ring-1 ring-white/80 backdrop-blur-[3px] backdrop-saturate-150 transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{ willChange: "transform" }}
      >
        <div ref={sceneRef} className="absolute left-0 top-0 origin-top-left">
          <div ref={copyRef} className="absolute">
            {armed && magnified}
          </div>
        </div>
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.5),transparent_45%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),inset_0_-10px_24px_rgba(17,21,20,0.08)]" />
      </div>

      <span
        ref={pillRef}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-30 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-graphite px-4 py-2.5 text-[14px] font-medium text-paper shadow-lg transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{ willChange: "transform" }}
      >
        {label} <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  );
}
