"use client";

import { cubicBezier, interpolate, useTime, useTransform, type MotionValue } from "framer-motion";
import { createContext, useContext, useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Tiny timeline toolkit for the project motions.
 *
 * Every scene is one 10-second loop driven by a single clock. Each element states *when*
 * it changes, in seconds from the start of the loop — so a scene reads like a storyboard —
 * and its look is a pure function of that clock. One clock means nothing can drift out of
 * sync, even on a slow phone, and looping is just `time % 10`.
 */

/** Length of one loop, in seconds. */
export const CYCLE = 10;
/** Apple-style ease-out used everywhere. */
const ease = cubicBezier(0.22, 1, 0.36, 1);

/** Seconds into the current loop. `null` = frozen at 0 (still poster). */
const ClockContext = createContext<MotionValue<number> | null>(null);

/** Starts a looping clock for everything inside. */
export function Clock({ children }: { children: ReactNode }) {
  const ms = useTime();
  const seconds = useTransform(ms, (v) => (v / 1000) % CYCLE);
  return <ClockContext.Provider value={seconds}>{children}</ClockContext.Provider>;
}

/** Calls `fn(t)` now and on every clock tick. */
function useTick(fn: (t: number) => void) {
  const clock = useContext(ClockContext);
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    if (!clock) return;
    ref.current(clock.get());
    return clock.on("change", (t) => ref.current(t));
  }, [clock]);
}

type Value = number | string;
type Props = Record<string, Value>;
type Frame = readonly [seconds: number, props: Props];

const TRANSFORM = new Set(["x", "y", "scale", "rotate"]);

/** Builds one function per property: seconds → value. */
function compile(frames: Frame[]) {
  const list: Frame[] = [...frames];
  if (list[0][0] > 0) list.unshift([0, list[0][1]]);
  if (list[list.length - 1][0] < CYCLE) list.push([CYCLE, list[list.length - 1][1]]);
  const times = list.map(([t]) => t);
  const keys = Object.keys(list[0][1]);
  const fns: Record<string, (t: number) => Value> = {};
  for (const k of keys) {
    const values = list.map(([, p]) => p[k]);
    fns[k] = values.every((v) => v === values[0])
      ? () => values[0]
      : (interpolate(times, values as number[], { ease, clamp: true }) as (t: number) => Value);
  }
  return fns;
}

/** Turns property values into inline styles. */
function toStyle(values: Record<string, Value>): CSSProperties {
  const style: Record<string, Value> = {};
  let transform = "";
  if (values.x !== undefined || values.y !== undefined) transform += `translate(${values.x ?? 0}px, ${values.y ?? 0}px) `;
  if (values.scale !== undefined) transform += `scale(${values.scale}) `;
  if (values.rotate !== undefined) transform += `rotate(${values.rotate}deg)`;
  if (transform) style.transform = transform.trim();
  for (const [k, v] of Object.entries(values)) if (!TRANSFORM.has(k)) style[k] = v;
  return style as CSSProperties;
}

function sample(fns: Record<string, (t: number) => Value>, t: number) {
  const out: Record<string, Value> = {};
  for (const k in fns) out[k] = fns[k](t);
  return out;
}

/** Keyframes across the whole loop: `[[0, {x: 0}], [2, {x: 0}], [2.6, {x: 40}]]`. */
export function Track({
  frames,
  className,
  style,
  children,
}: {
  frames: Frame[];
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Frames are written inline in each scene, so key them by content, not identity.
  const sig = JSON.stringify(frames);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fns = useMemo(() => compile(frames), [sig]);
  const last = useRef<Record<string, string>>({});

  useTick((t) => {
    const el = ref.current;
    if (!el) return;
    const next = toStyle(sample(fns, t)) as Record<string, Value>;
    for (const k in next) {
      const v = String(next[k]);
      if (last.current[k] !== v) {
        last.current[k] = v;
        el.style.setProperty(k === "transform" ? "transform" : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`), v);
      }
    }
  });

  return (
    <div ref={ref} className={className} style={{ ...style, ...toStyle(sample(fns, 0)) }}>
      {children}
    </div>
  );
}

/** Appears at second `t` (fade + small rise by default). Optional `out` hides it again. */
export function At({
  t,
  out,
  d = 0.55,
  from = { opacity: 0, y: 8 },
  to = { opacity: 1, y: 0 },
  className,
  style,
  children,
}: {
  t: number;
  out?: number;
  d?: number;
  from?: Props;
  to?: Props;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const frames: Frame[] = [
    [t, from],
    [t + d, to],
  ];
  if (out !== undefined) frames.push([out, to], [out + d * 0.7, from]);
  return (
    <Track frames={frames} className={className} style={style}>
      {children}
    </Track>
  );
}

/** Text typed one character at a time, starting at `t`. */
export function Typed({ t, text, speed = 0.055, className }: { t: number; text: string; speed?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useTick((now) => {
    const n = Math.max(0, Math.min(text.length, Math.floor((now - t) / speed) + 1));
    const v = now < t ? "" : text.slice(0, n);
    if (ref.current && ref.current.textContent !== v) ref.current.textContent = v;
  });
  return <span ref={ref} className={className} />;
}

/** A number that counts from `from` to `to`, starting at `t`. */
export function Count({
  t,
  from = 0,
  to,
  d = 1.2,
  format = (n: number) => Math.round(n).toLocaleString("en-US"),
  className,
}: {
  t: number;
  from?: number;
  to: number;
  d?: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useTick((now) => {
    const p = ease(Math.max(0, Math.min(1, (now - t) / d)));
    const v = format(from + (to - from) * p);
    if (ref.current && ref.current.textContent !== v) ref.current.textContent = v;
  });
  return (
    <span ref={ref} className={className}>
      {format(from)}
    </span>
  );
}

/**
 * A pointer that glides between points and clicks.
 * `moves`: `[seconds, x, y]` in the content area. `clicks`: seconds when it presses.
 */
export function Cursor({ moves, clicks = [], hideAt }: { moves: [number, number, number][]; clicks?: number[]; hideAt?: number }) {
  const first = moves[0];
  const frames: Frame[] = [[Math.max(first[0] - 0.3, 0), { x: first[1], y: first[2], opacity: 0 }]];
  for (const [t, x, y] of moves) frames.push([t, { x, y, opacity: 1 }]);
  if (hideAt !== undefined) {
    const last = moves[moves.length - 1];
    frames.push([hideAt, { x: last[1], y: last[2], opacity: 1 }], [hideAt + 0.3, { x: last[1], y: last[2], opacity: 0 }]);
  }
  const press: Frame[] = clicks.length
    ? clicks.flatMap((c) => [[c - 0.06, { scale: 1 }] as Frame, [c, { scale: 0.82 }] as Frame, [c + 0.14, { scale: 1 }] as Frame])
    : [[0, { scale: 1 }]];
  return (
    <Track frames={frames} className="pointer-events-none absolute left-0 top-0 z-50">
      {clicks.map((c) => (
        <Track
          key={c}
          frames={[
            [c, { scale: 0.2, opacity: 0 }],
            [c + 0.05, { scale: 0.4, opacity: 0.55 }],
            [c + 0.5, { scale: 1.6, opacity: 0 }],
          ]}
          className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-white mix-blend-difference"
        />
      ))}
      <Track frames={press}>
        <svg width="18" height="22" viewBox="0 0 18 22" className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]">
          <path d="M1 1 L1 17 L5.2 13.2 L8 20 L11 18.8 L8.3 12.2 L14 12.2 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </Track>
    </Track>
  );
}

/** A small notification that slides in at `t` and leaves at `out`. */
export function Toast({
  t,
  out,
  className = "",
  style,
  children,
}: {
  t: number;
  out?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <At
      t={t}
      out={out}
      from={{ opacity: 0, y: 14, scale: 0.96 }}
      to={{ opacity: 1, y: 0, scale: 1 }}
      className={`absolute z-40 flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] font-semibold shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)] ${className}`}
      style={style}
    >
      {children}
    </At>
  );
}

/** Grey placeholder line — stands in for text that isn't the point of the scene. */
export function Line({ w, className = "", style }: { w: number | string; className?: string; style?: CSSProperties }) {
  return <span className={`block h-[6px] rounded-full bg-current opacity-15 ${className}`} style={{ width: w, ...style }} />;
}
