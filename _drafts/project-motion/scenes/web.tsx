"use client";

import { Check, Download, Lock, Moon, Search, Star, Sun, TriangleAlert } from "lucide-react";
import type { SceneProps } from "../ProjectMotion";
import { At, Count, Cursor, Line, Toast, Track, Typed } from "../primitives";

/* Content area is 640 × 370 (the window minus its 30px bar). Times are seconds in the 10s loop;
   the brand intro covers 0–2.4s, so every scene starts around 2.4s. */

/* ───────────────────────── SUTURA ─────────────────────────
   A job order is blocked by "No DP, No Cut", the GCash downpayment unlocks it,
   then it's dragged through production to QC and is ready for pickup. */
export function SuturaScene({ b }: SceneProps) {
  const cols = ["Design", "Pattern", "Cutting", "Sewing", "QC"];
  const COL = 106;
  const GAP = 6;
  const x = (i: number) => i * (COL + GAP) + 4;
  const steps = [5.2, 5.9, 6.6, 7.3];

  return (
    <div className="absolute inset-0" style={{ background: "#faf7f2", color: "#3a2f26" }}>
      <div className="absolute bottom-0 left-0 top-0 flex w-[52px] flex-col items-center gap-3 pt-4" style={{ background: b.brand }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="h-6 w-6 rounded-lg" style={{ background: i === 1 ? "rgba(250,247,242,0.9)" : "rgba(250,247,242,0.18)" }} />
        ))}
      </div>
      <div className="absolute left-[68px] right-4 top-3 flex items-center justify-between">
        <div>
          <p className="text-[13px] font-bold">Job orders</p>
          <p className="text-[10px] opacity-60">Production board</p>
        </div>
        <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold" style={{ background: "#efe7dc", color: b.brand }}>
          Pro plan
        </span>
      </div>

      <div className="absolute left-[68px] top-[52px]" style={{ width: 5 * COL + 4 * GAP + 8, height: 306 }}>
        {cols.map((c, i) => (
          <div key={c} className="absolute top-0 h-full rounded-xl" style={{ left: x(i) - 4, width: COL + 8, background: "#f1ebe2" }}>
            {i === 4 && (
              <At t={7.25} out={8.8} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0 rounded-xl ring-2" style={{ boxShadow: `inset 0 0 0 2px ${b.accent}` }} />
            )}
            <div className="flex items-center justify-between px-2.5 pt-2 text-[10px] font-semibold">
              {c}
              <span className="opacity-40">{[3, 2, 2, 4, 1][i]}</span>
            </div>
            {[0, 1].map((k) => (
              <div key={k} className="absolute left-1 right-1 rounded-lg bg-white p-2 shadow-sm" style={{ top: 128 + k * 56, height: 48 }}>
                <Line w="70%" />
                <Line w="45%" className="mt-2" />
                <span className="mt-2 block h-1.5 w-8 rounded-full" style={{ background: ["#e9c9a6", "#cdd9c4", "#d8cbe6"][(i + k) % 3] }} />
              </div>
            ))}
          </div>
        ))}

        {/* The job order we follow */}
        <Track
          frames={[
            [0, { x: x(0), rotate: 0, scale: 1 }],
            [4.55, { x: x(0), rotate: 0, scale: 1 }],
            [4.75, { x: x(0), rotate: 2.5, scale: 1.05 }],
            [steps[0], { x: x(1), rotate: 2.5, scale: 1.05 }],
            [steps[1], { x: x(2), rotate: 2.5, scale: 1.05 }],
            [steps[2], { x: x(3), rotate: 2.5, scale: 1.05 }],
            [steps[3], { x: x(4), rotate: 2.5, scale: 1.05 }],
            [7.55, { x: x(4), rotate: 0, scale: 1 }],
          ]}
          className="absolute top-[26px] z-10 rounded-lg bg-white p-2.5 shadow-[0_10px_24px_-12px_rgba(79,63,50,0.6)]"
          style={{ width: COL - 8, height: 94 }}
        >
          <p className="truncate text-[10.5px] font-bold leading-tight">Barong</p>
          <p className="truncate text-[8.5px] opacity-55">Walk-in job order</p>
          <div className="relative mt-2 h-[18px]">
            <At t={0} out={3.9} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap rounded-md bg-[#fde8e6] px-1.5 text-[8px] font-bold text-[#b42318]">
              <Lock size={9} strokeWidth={2.5} /> No DP, No Cut
            </At>
            <At t={4.05} out={7.5} from={{ opacity: 0, scale: 0.8 }} to={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap rounded-md bg-[#e3f4e6] px-1.5 text-[8px] font-bold text-[#1d7a3a]">
              <Check size={9} strokeWidth={3} /> DP paid · 50%
            </At>
            <At t={7.6} from={{ opacity: 0, scale: 0.8 }} to={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 text-[8px] font-bold text-white" style={{ background: b.accent }}>
              <Check size={9} strokeWidth={3} /> Ready for pickup
            </At>
          </div>
          <Track
            frames={[
              [0, { width: "0%" }],
              [steps[0], { width: "25%" }],
              [steps[1], { width: "50%" }],
              [steps[2], { width: "75%" }],
              [steps[3], { width: "100%" }],
            ]}
            className="mt-2 h-1 rounded-full"
            style={{ background: b.accent }}
          />
        </Track>
      </div>

      <Toast t={3.3} out={4.9} className="bottom-4 right-4 bg-white text-[#1d7a3a]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e3f4e6]">
          <Check size={11} strokeWidth={3} />
        </span>
        GCash downpayment received
      </Toast>
      <Toast t={8.0} className="bottom-4 right-4 bg-[#3a2f26] text-[#faf7f2]">
        <Lock size={11} /> No Balance, No Claim · balance due at pickup
      </Toast>

      <Cursor
        moves={[
          [4.1, 170, 140],
          [4.5, 130, 118],
          [steps[0], 130 + 112, 118],
          [steps[1], 130 + 224, 118],
          [steps[2], 130 + 336, 118],
          [steps[3], 130 + 448, 118],
          [7.9, 560, 200],
        ]}
        clicks={[4.55]}
        hideAt={8.4}
      />
    </div>
  );
}

/* ───────────────────────── SSC STI College Davao ─────────────────────────
   Live search filters the announcements, then the Tigi-Ay 2025 intramurals tab,
   the dark/light theme switch, and a confetti celebration. */
export function SscScene({ b }: SceneProps) {
  const tabs = ["Home", "Announcements", "Events", "Tigi-Ay", "Officers"];
  const tabX = [16, 64, 160, 214, 268];
  const tabW = [40, 88, 46, 46, 52];
  const cards = [
    { tag: "Intramurals", match: true },
    { tag: "Academic", match: false },
    { tag: "Intramurals", match: true },
    { tag: "Council", match: false },
  ];
  const teams = ["Dragon Vanguard", "Pegasus Fury", "Phoenix Invictus"];
  const teamColor = ["#ef4444", "#3b82f6", "#f59e0b"];

  return (
    <Track
      frames={[
        [0, { backgroundColor: "#15140f", color: "#f2efe7" }],
        [7.35, { backgroundColor: "#15140f", color: "#f2efe7" }],
        [7.8, { backgroundColor: "#f4f2ec", color: "#1c1b17" }],
      ]}
      className="absolute inset-0"
    >
      {/* nav */}
      <div className="absolute inset-x-0 top-0 flex h-[44px] items-center px-4">
        <span className="mr-4 flex h-7 w-7 items-center justify-center rounded-lg text-[9px] font-black text-white" style={{ background: b.accent }}>
          SSC
        </span>
        <div className="relative flex h-full flex-1 items-center text-[10.5px] font-medium">
          <Track
            frames={[
              [0, { x: tabX[1], width: tabW[1] }],
              [5.4, { x: tabX[1], width: tabW[1] }],
              [5.8, { x: tabX[3], width: tabW[3] }],
            ]}
            className="absolute top-[11px] h-[22px] rounded-full"
            style={{ background: "color-mix(in srgb, currentColor 12%, transparent)" }}
          />
          {tabs.map((t, i) => (
            <span key={t} className="absolute" style={{ left: tabX[i] + 8 }}>
              {t}
            </span>
          ))}
        </div>
        <div className="relative h-7 w-7 rounded-full" style={{ background: "color-mix(in srgb, currentColor 10%, transparent)" }}>
          <At t={0} out={7.35} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0 flex items-center justify-center">
            <Moon size={13} />
          </At>
          <At t={7.45} from={{ opacity: 0, rotate: -90 }} to={{ opacity: 1, rotate: 0 }} className="absolute inset-0 flex items-center justify-center">
            <Sun size={13} />
          </At>
        </div>
      </div>

      {/* Announcements tab */}
      <At t={0} out={5.45} d={0.3} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-x-4 bottom-0 top-[52px]">
        <div className="flex h-[34px] items-center gap-2 rounded-xl px-3 text-[11px]" style={{ background: "color-mix(in srgb, currentColor 8%, transparent)" }}>
          <Search size={13} className="opacity-60" />
          <span className="relative">
            <Typed t={3.05} text="intramurals" speed={0.07} />
            <Track frames={[[2.9, { opacity: 0 }], [3.0, { opacity: 1 }], [4.0, { opacity: 1 }], [4.1, { opacity: 0 }]]} className="absolute -right-1 top-0 h-full w-px bg-current" />
          </span>
          <At t={3.95} from={{ opacity: 0 }} to={{ opacity: 0.55 }} className="ml-auto text-[10px]">
            2 results
          </At>
        </div>
        <div className="relative mt-3">
          {cards.map((c, i) => {
            const target = c.match ? cards.slice(0, i).filter((k) => k.match).length : i;
            return (
              <Track
                key={i}
                frames={[
                  [0, { y: i * 66, opacity: 1, scale: 1 }],
                  [3.85, { y: i * 66, opacity: 1, scale: 1 }],
                  [4.35, { y: target * 66, opacity: c.match ? 1 : 0, scale: c.match ? 1 : 0.96 }],
                ]}
                className="absolute inset-x-0 flex h-[58px] items-center gap-3 rounded-xl px-3"
                style={{ background: "color-mix(in srgb, currentColor 6%, transparent)" }}
              >
                <span className="h-9 w-9 shrink-0 rounded-lg" style={{ background: c.match ? `color-mix(in srgb, ${b.accent} 45%, transparent)` : "color-mix(in srgb, currentColor 12%, transparent)" }} />
                <div className="flex-1">
                  <Line w={c.match ? "62%" : "50%"} style={{ opacity: 0.35 }} />
                  <Line w="38%" className="mt-2" />
                </div>
                <span className="rounded-full px-2 py-0.5 text-[9px] font-semibold" style={{ background: "color-mix(in srgb, currentColor 10%, transparent)" }}>
                  {c.tag}
                </span>
              </Track>
            );
          })}
        </div>
      </At>

      {/* Tigi-Ay tab */}
      <At t={5.7} d={0.5} className="absolute inset-x-4 bottom-0 top-[56px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-60">Intramurals</p>
        <p className="font-head text-[26px] font-bold leading-tight tracking-[-0.02em]">Tigi-Ay 2025</p>
        <p className="text-[11px] opacity-60">December 9–11, 2025</p>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            { n: 38, l: "events" },
            { n: 3, l: "days" },
            { n: 3, l: "teams" },
          ].map((s, i) => (
            <div key={s.l} className="rounded-xl px-3 py-2.5" style={{ background: "color-mix(in srgb, currentColor 7%, transparent)" }}>
              <Count t={5.9 + i * 0.1} to={s.n} d={1} className="block font-head text-[24px] font-bold leading-none" />
              <span className="text-[10px] opacity-60">{s.l}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {teams.map((t, i) => (
            <At key={t} t={6.4 + i * 0.15} from={{ opacity: 0, y: 10, scale: 0.94 }} to={{ opacity: 1, y: 0, scale: 1 }} className="flex items-center gap-2 rounded-xl px-3 py-3" style={{ background: "color-mix(in srgb, currentColor 7%, transparent)" }}>
              <span className="h-6 w-6 shrink-0 rounded-full" style={{ background: teamColor[i] }} />
              <span className="text-[10.5px] font-semibold leading-tight">{t}</span>
            </At>
          ))}
        </div>
      </At>

      <Confetti t={8.15} cx={320} cy={210} />

      <Cursor
        moves={[
          [2.55, 330, 140],
          [2.9, 120, 72],
          [5.2, 230, 90],
          [5.45, 238, 52],
          [7.0, 560, 80],
          [7.3, 610, 52],
        ]}
        clicks={[2.95, 5.5, 7.35]}
        hideAt={8.1}
      />
    </Track>
  );
}

function Confetti({ t, cx, cy }: { t: number; cx: number; cy: number }) {
  const colors = ["#ef4444", "#3b82f6", "#f59e0b", "#22c55e", "#a855f7", "#ec4899"];
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {Array.from({ length: 30 }, (_, i) => {
        const a = ((i * 137.5) % 360) * (Math.PI / 180);
        const dist = 90 + ((i * 53) % 150);
        const dx = Math.cos(a) * dist;
        const dy = Math.sin(a) * dist * 0.75;
        return (
          <Track
            key={i}
            frames={[
              [t, { x: cx, y: cy, opacity: 0, rotate: 0 }],
              [t + 0.05, { x: cx, y: cy, opacity: 1, rotate: 0 }],
              [t + 0.7, { x: cx + dx, y: cy + dy, opacity: 1, rotate: i * 47 }],
              [t + 1.5, { x: cx + dx * 1.1, y: cy + dy + 90, opacity: 0, rotate: i * 95 }],
            ]}
            className="absolute left-0 top-0 h-[9px] w-[5px] rounded-[1px]"
            style={{ background: colors[i % colors.length] }}
          />
        );
      })}
    </div>
  );
}

/* ───────────────────────── Financial Advisor ─────────────────────────
   The hero and its 5.0 rating (computed from 12 reviews), a scroll to the six
   solutions, then an inquiry sent through the contact form. */
export function AdvisorScene({ b }: SceneProps) {
  const solutions = ["Life Protection", "Health Protection", "Savings & Investment", "Education Planning", "Retirement Planning", "Wealth Accumulation"];
  const SEC = 330;

  return (
    <div className="absolute inset-0" style={{ background: "#f6f3ee", color: "#13261b" }}>
      <div className="absolute inset-x-0 top-0 z-20 flex h-[40px] items-center justify-between border-b border-black/5 bg-[#f6f3ee]/95 px-5">
        <span className="font-head text-[13px] font-bold tracking-[-0.01em]">Tobbie Llenado</span>
        <div className="flex items-center gap-4 text-[10px] opacity-70">
          <span>About</span>
          <span>Solutions</span>
          <span>Reviews</span>
        </div>
        <span className="rounded-full px-3 py-1.5 text-[10px] font-semibold text-white" style={{ background: b.brand }}>
          Contact
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[40px] overflow-hidden">
        <Track
          frames={[
            [0, { y: 0 }],
            [4.7, { y: 0 }],
            [5.4, { y: -SEC }],
            [6.85, { y: -SEC }],
            [7.5, { y: -2 * SEC }],
          ]}
          className="absolute inset-x-0 top-0"
        >
          {/* Hero */}
          <section className="relative flex px-7 pt-9" style={{ height: SEC }}>
            <div className="w-[56%]">
              <At t={2.5} className="mb-3 inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold" style={{ background: "#e3ebe4", color: b.brand }}>
                Financial advisor · Davao
              </At>
              <p className="font-head text-[30px] font-bold leading-[1.02] tracking-[-0.035em]">
                {["Plan for the", "people who", "count on you."].map((l, i) => (
                  <At key={l} t={2.6 + i * 0.14} from={{ opacity: 0, y: 18 }} to={{ opacity: 1, y: 0 }} className="block">
                    {l}
                  </At>
                ))}
              </p>
              <At t={3.15} className="mt-4 flex items-center gap-2">
                <span className="flex" style={{ color: "#e0a526" }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <Count t={3.3} to={5} d={1.1} format={(n) => n.toFixed(1)} className="text-[13px] font-bold" />
                <span className="text-[10px] opacity-60">from 12 client reviews</span>
              </At>
              <At t={3.45} className="mt-4 flex gap-2">
                <span className="rounded-full px-4 py-2 text-[10.5px] font-semibold text-white" style={{ background: b.brand }}>
                  Book a free consult
                </span>
                <span className="rounded-full px-4 py-2 text-[10.5px] font-semibold ring-1 ring-black/15">See solutions</span>
              </At>
            </div>
            <At t={2.8} from={{ opacity: 0, scale: 0.92 }} to={{ opacity: 1, scale: 1 }} className="relative ml-auto h-[230px] w-[200px] rounded-[22px]" style={{ background: `linear-gradient(160deg, #557a62, ${b.brand} 70%)` }}>
              <span className="absolute left-1/2 top-[38px] h-[70px] w-[70px] -translate-x-1/2 rounded-full bg-white/25" />
              <span className="absolute bottom-0 left-1/2 h-[90px] w-[130px] -translate-x-1/2 rounded-t-[60px] bg-white/20" />
              <At t={3.7} from={{ opacity: 0, x: 16 }} to={{ opacity: 1, x: 0 }} className="absolute -left-10 bottom-6 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] font-semibold shadow-lg">
                <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: "#e3ebe4", color: b.brand }}>
                  <Check size={12} strokeWidth={3} />
                </span>
                Plain-language advice
              </At>
            </At>
          </section>

          {/* Solutions */}
          <section className="px-7 pt-7" style={{ height: SEC }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-55">Solutions</p>
            <p className="mb-4 font-head text-[22px] font-bold tracking-[-0.02em]">Six ways to plan ahead</p>
            <div className="grid grid-cols-3 gap-2.5">
              {solutions.map((s, i) => (
                <At key={s} t={5.3 + i * 0.1} from={{ opacity: 0, y: 14 }} to={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-3.5 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.3)]">
                  <span className="mb-3 block h-7 w-7 rounded-lg" style={{ background: ["#e3ebe4", "#f3e6d6", "#e2e9f3"][i % 3] }} />
                  <p className="text-[11px] font-bold leading-tight">{s}</p>
                  <Line w="80%" className="mt-2" />
                </At>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="flex gap-6 px-7 pt-7" style={{ height: SEC }}>
            <div className="w-[38%]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-55">Contact</p>
              <p className="font-head text-[22px] font-bold leading-tight tracking-[-0.02em]">Let&apos;s talk about your plan.</p>
              <Line w="90%" className="mt-4" />
              <Line w="70%" className="mt-2" />
            </div>
            <div className="flex-1 rounded-2xl bg-white p-4 shadow-[0_8px_24px_-14px_rgba(0,0,0,0.3)]">
              {[
                { l: "Name", v: "Maria", t: 7.55 },
                { l: "Email", v: "maria@email.com", t: 7.9 },
              ].map((f) => (
                <div key={f.l} className="mb-2.5">
                  <p className="mb-1 text-[9px] font-semibold opacity-55">{f.l}</p>
                  <div className="flex h-[28px] items-center rounded-lg bg-[#f3f1ec] px-2.5 text-[11px]">
                    <Typed t={f.t} text={f.v} speed={0.035} />
                  </div>
                </div>
              ))}
              <p className="mb-1 text-[9px] font-semibold opacity-55">Message</p>
              <div className="mb-3 h-[40px] rounded-lg bg-[#f3f1ec] px-2.5 py-2 text-[11px]">
                <Typed t={8.35} text="Hi! I'd like to ask about retirement planning." speed={0.012} />
              </div>
              <span className="flex h-[30px] items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: b.brand }}>
                Send inquiry
              </span>
            </div>
          </section>
        </Track>
      </div>

      <Toast t={9.0} className="bottom-4 left-1/2 -translate-x-1/2 bg-[#13261b] text-white">
        <Check size={12} strokeWidth={3} /> Inquiry sent
      </Toast>

      <Cursor
        moves={[
          [4.2, 300, 250],
          [4.6, 330, 230],
          [7.2, 470, 300],
          [8.75, 470, 318],
        ]}
        clicks={[8.85]}
        hideAt={9.3}
      />
    </div>
  );
}

/* ───────────────────────── VCCC ─────────────────────────
   A delegate's QR badge draws itself (3-day conference), the camera scanner redeems
   their lunch, a second scan is blocked, and the meal audit goes to Excel. */
export function VcccScene({ b }: SceneProps) {
  const N = 11;
  // Simple QR-looking pattern: finder squares in three corners + scattered modules.
  const isFinder = (r: number, c: number) => {
    const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 3 && c >= c0 && c < c0 + 3;
    return inBox(0, 0) || inBox(0, N - 3) || inBox(N - 3, 0);
  };
  const cells: { r: number; c: number; d: number }[] = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      const on = isFinder(r, c) || (r * 7 + c * 13 + r * c) % 3 === 0;
      if (on) cells.push({ r, c, d: ((r * 31 + c * 17) % 23) / 23 });
    }

  return (
    <div className="absolute inset-0" style={{ background: "#f6f6fb", color: "#221d45" }}>
      <div className="absolute left-0 top-0 flex h-full w-[52px] flex-col items-center gap-3 pt-4" style={{ background: b.brand }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="h-6 w-6 rounded-lg" style={{ background: i === 2 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.18)" }} />
        ))}
      </div>

      <div className="absolute left-[68px] right-4 top-3 flex items-center justify-between">
        <div>
          <p className="text-[13px] font-bold">Meal check-in</p>
          <div className="mt-1 flex gap-1">
            {[1, 2, 3, 4, 5].map((d) => (
              <span
                key={d}
                className="rounded-md px-1.5 py-0.5 text-[8.5px] font-semibold"
                style={d <= 3 ? { background: d === 2 ? b.brand : "#e6e3f5", color: d === 2 ? "#fff" : b.brand } : { background: "#efeff3", color: "#b3b1c4" }}
              >
                Day {d}
              </span>
            ))}
            <span className="ml-1 text-[9px] opacity-50">3-day conference</span>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[10px] font-semibold ring-1 ring-black/10">
          <Download size={11} /> Export Excel
        </span>
      </div>

      {/* Badge */}
      <At t={2.45} from={{ opacity: 0, y: 18, rotate: -3 }} to={{ opacity: 1, y: 0, rotate: 0 }} className="absolute left-[76px] top-[66px] h-[286px] w-[200px] overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-20px_rgba(34,29,69,0.55)]">
        <div className="h-[54px]" style={{ background: `linear-gradient(120deg, ${b.brand}, #6d5fc9)` }} />
        <span className="absolute left-1/2 top-[26px] h-[56px] w-[56px] -translate-x-1/2 rounded-full border-4 border-white bg-[#d9d5ee]" />
        <div className="mt-[34px] flex flex-col items-center gap-1.5">
          <Line w={110} style={{ opacity: 0.4 }} />
          <span className="rounded-full px-2 py-0.5 text-[8.5px] font-semibold" style={{ background: "#e6e3f5", color: b.brand }}>
            Delegate · Pastor
          </span>
        </div>
        <div className="relative mx-auto mt-3" style={{ width: N * 9, height: N * 9 }}>
          {cells.map(({ r, c, d }) => (
            <At key={`${r}-${c}`} t={2.9 + d * 1.1} d={0.15} from={{ opacity: 0, scale: 0.3 }} to={{ opacity: 1, scale: 1 }} className="absolute h-[8px] w-[8px] rounded-[1.5px]" style={{ left: c * 9, top: r * 9, background: "#221d45" }} />
          ))}
        </div>
        <p className="mt-2 text-center text-[9px] font-semibold opacity-55">Valid Day 1 – Day 3</p>
      </At>

      {/* Scanner */}
      <div className="absolute left-[300px] right-4 top-[66px] h-[286px]">
        <div className="relative h-[200px] overflow-hidden rounded-2xl bg-[#17142e]">
          {[
            "left-3 top-3 border-l-2 border-t-2",
            "right-3 top-3 border-r-2 border-t-2",
            "bottom-3 left-3 border-b-2 border-l-2",
            "bottom-3 right-3 border-b-2 border-r-2",
          ].map((cls) => (
            <span key={cls} className={`absolute h-6 w-6 rounded-[3px] border-white/80 ${cls}`} />
          ))}
          <At t={4.5} out={6.0} from={{ opacity: 0, scale: 0.8, rotate: -6 }} to={{ opacity: 1, scale: 1, rotate: 4 }} className="absolute left-1/2 top-1/2 -ml-[38px] -mt-[38px] grid h-[76px] w-[76px] grid-cols-5 gap-[3px] rounded-lg bg-white p-2">
            {Array.from({ length: 25 }, (_, i) => (
              <span key={i} className="rounded-[1px]" style={{ background: (i * 7) % 3 === 0 || [0, 4, 20].includes(i) ? "#221d45" : "transparent" }} />
            ))}
          </At>
          <At t={6.7} out={7.8} from={{ opacity: 0, scale: 0.8, rotate: 6 }} to={{ opacity: 1, scale: 1, rotate: -3 }} className="absolute left-1/2 top-1/2 -ml-[38px] -mt-[38px] grid h-[76px] w-[76px] grid-cols-5 gap-[3px] rounded-lg bg-white p-2">
            {Array.from({ length: 25 }, (_, i) => (
              <span key={i} className="rounded-[1px]" style={{ background: (i * 7) % 3 === 0 || [0, 4, 20].includes(i) ? "#221d45" : "transparent" }} />
            ))}
          </At>
          <Track
            frames={[
              [0, { y: 20, opacity: 0 }],
              [4.7, { y: 20, opacity: 1 }],
              [5.2, { y: 175, opacity: 1 }],
              [5.6, { y: 20, opacity: 1 }],
              [5.75, { y: 20, opacity: 0 }],
              [6.85, { y: 20, opacity: 1 }],
              [7.3, { y: 175, opacity: 1 }],
              [7.4, { y: 175, opacity: 0 }],
            ]}
            className="absolute inset-x-6 top-0 h-[2px] bg-[#8b7cf6] shadow-[0_0_14px_3px_rgba(139,124,246,0.7)]"
          />
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-white/50">Camera scanner</span>
        </div>

        <div className="relative mt-3 h-[38px]">
          <At t={5.7} out={6.6} from={{ opacity: 0, y: 8 }} to={{ opacity: 1, y: 0 }} className="absolute inset-0 flex items-center gap-2 rounded-xl bg-[#e3f4e6] px-3 text-[10.5px] font-semibold text-[#1d7a3a]">
            <Check size={13} strokeWidth={3} /> Lunch · Day 2 — redeemed
          </At>
          <At t={7.35} from={{ opacity: 0, y: 8 }} to={{ opacity: 1, y: 0 }} className="absolute inset-0 flex items-center gap-2 rounded-xl bg-[#fdf0d5] px-3 text-[10.5px] font-semibold text-[#9a5b00]">
            <TriangleAlert size={13} /> Already redeemed for this meal
          </At>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[10px] ring-1 ring-black/5">
          <span className="opacity-60">Lunch served · Day 2</span>
          <Count t={5.7} from={141} to={142} d={0.4} className="font-bold" />
        </div>
      </div>

      <Toast t={8.55} className="right-4 top-[46px] bg-[#221d45] text-white">
        <Download size={11} /> Meal audit exported · .xlsx
      </Toast>
      <Cursor
        moves={[
          [7.9, 470, 120],
          [8.3, 590, 26],
        ]}
        clicks={[8.4]}
        hideAt={9.2}
      />
    </div>
  );
}
