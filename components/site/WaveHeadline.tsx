"use client";

import { useEffect, useRef } from "react";

/** `hover`: letters on this line lift toward the pointer (others only do the load wave). */
type Line = { text: string; className?: string; hover?: boolean };

/**
 * Headline whose letters ripple in as a wave on load, then lift toward the
 * pointer on hover (letters closest to the cursor rise the most).
 * Positions are read from offsetLeft/offsetTop so the lifted letters don't
 * feed back into the measurement. Reduced-motion users get static text.
 */
export function WaveHeadline({ lines, className = "" }: { lines: Line[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return; // touch screens: load wave only

    const letters = Array.from(h.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    let centers: { x: number; y: number }[] = [];
    const measure = () => {
      centers = letters.map((el) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let node: HTMLElement | null = el;
        while (node && node !== h) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return { x, y };
      });
    };
    measure();

    let raf = 0;
    let px = 0;
    let py = 0;
    let inside = false;
    const RADIUS = 170;
    const LIFT = 0.22; // in em

    const paint = () => {
      raf = 0;
      letters.forEach((el, i) => {
        const c = centers[i];
        const dx = px - c.x;
        const dy = (py - c.y) * 0.7;
        const f = inside ? Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS) : 0;
        const e = f * f * (3 - 2 * f); // smoothstep
        el.style.transform = e > 0.001 ? `translateY(${(-e * LIFT).toFixed(3)}em) rotate(${((-dx / RADIUS) * 5 * e).toFixed(2)}deg)` : "";
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      const r = h.getBoundingClientRect();
      // Pointer is in screen pixels; letter centers are in layout pixels. They differ when the
      // page is zoomed (see the 1440px+ zoom in globals.css), so convert between them.
      const scale = r.width ? h.offsetWidth / r.width : 1;
      px = (e.clientX - r.left) * scale;
      py = (e.clientY - r.top) * scale;
      inside = true;
      schedule();
    };
    const onLeave = () => {
      inside = false;
      schedule();
    };

    // Only the hover-enabled line(s) react — pointer over other lines does nothing.
    const zones = Array.from(h.querySelectorAll<HTMLElement>("[data-hover-line]"));
    zones.forEach((z) => {
      z.addEventListener("pointermove", onMove);
      z.addEventListener("pointerleave", onLeave);
    });
    const ro = new ResizeObserver(measure);
    ro.observe(h);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      zones.forEach((z) => {
        z.removeEventListener("pointermove", onMove);
        z.removeEventListener("pointerleave", onLeave);
      });
      ro.disconnect();
    };
  }, []);

  let index = 0;
  return (
    <h1 ref={ref} aria-label={lines.map((l) => l.text).join(" ")} className={`relative ${className}`}>
      {lines.map((line) => (
        <span
          key={line.text}
          aria-hidden="true"
          data-hover-line={line.hover ? "" : undefined}
          className={`${line.hover ? "inline-block" : "block"} ${line.className ?? ""}`}
        >
          {line.text.split(" ").map((word, w, words) => (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch) => {
                  const i = index++;
                  return (
                    <span
                      key={i}
                      data-letter={line.hover ? "" : undefined}
                      className="wave-letter"
                      style={{ ["--i" as string]: i }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              {w < words.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
