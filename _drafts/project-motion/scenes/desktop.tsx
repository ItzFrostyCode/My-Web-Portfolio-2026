"use client";

import { Check, CircleAlert, Hash, Lock, MapPin, Plus, ShieldCheck } from "lucide-react";
import type { SceneProps } from "../ProjectMotion";
import { At, Count, Cursor, Toast, Track, Typed } from "../primitives";

/* Content area is 640 × 370. The brand intro covers 0–2.4s. Amounts and names are
   sample data; the rules shown (limits, rates, order of allocation) are the real ones. */

const peso = (n: number) => `₱${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ───────────────────────── Gym Subscription Membership System ─────────────────────────
   Startup scan flags expired memberships, then a renewal stacks onto the days left. */
export function GymScene({ b }: SceneProps) {
  const rows = [
    { n: "R. Dela Cruz", p: "Monthly", e: "12 days left", exp: false },
    { n: "A. Santos", p: "Quarterly", e: "Ended Dec 20", exp: true },
    { n: "J. Reyes", p: "Monthly", e: "21 days left", exp: false },
    { n: "M. Garcia", p: "Monthly", e: "Ended Dec 18", exp: true },
    { n: "K. Lim", p: "Annual", e: "184 days left", exp: false },
  ];
  const nav = ["Dashboard", "Members", "Plans", "Attendance", "Trainers", "Equipment", "Payments"];

  return (
    <div className="absolute inset-0 bg-[#f4f6fa] text-[#0b1428]">
      <div className="absolute bottom-0 left-0 top-0 w-[128px] px-2 pt-3" style={{ background: b.brand }}>
        {nav.map((n, i) => (
          <div key={n} className="mb-1 rounded-md px-2.5 py-1.5 text-[10px]" style={i === 1 ? { background: "rgba(255,255,255,0.12)", color: "#fff", fontWeight: 600 } : { color: "rgba(223,230,242,0.6)" }}>
            {n}
          </div>
        ))}
      </div>

      <div className="absolute left-[144px] right-4 top-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[14px] font-bold">Members</p>
          <span className="rounded-md px-2.5 py-1 text-[9.5px] font-semibold text-white" style={{ background: b.accent }}>
            + Add member
          </span>
        </div>
        <div className="overflow-hidden rounded-lg bg-white ring-1 ring-black/5">
          <div className="grid grid-cols-[1.4fr_1fr_1.2fr_0.9fr_0.7fr] bg-[#f0f3f8] px-3 py-2 text-[9px] font-semibold uppercase tracking-wide opacity-60">
            <span>Member</span>
            <span>Plan</span>
            <span>Ends</span>
            <span>Status</span>
            <span />
          </div>
          {rows.map((r, i) => (
            <div key={r.n} className="relative grid h-[42px] grid-cols-[1.4fr_1fr_1.2fr_0.9fr_0.7fr] items-center border-t border-black/5 px-3 text-[10.5px]">
              <span className="font-medium">{r.n}</span>
              <span className="opacity-70">{r.p}</span>
              <span className="relative opacity-70">
                {i === 0 ? (
                  <>
                    <At t={0} out={6.9} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-y-0 left-0 flex items-center">
                      {r.e}
                    </At>
                    <At t={7.0} className="absolute inset-y-0 left-0 flex items-center font-semibold text-[#2563eb]">
                      42 days left
                    </At>
                  </>
                ) : (
                  r.e
                )}
              </span>
              <span className="relative h-[18px]">
                <At t={0} out={r.exp ? 3.75 + i * 0.12 : undefined} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0 flex w-fit items-center rounded-full bg-[#e3f4e6] px-2 text-[9px] font-semibold text-[#1d7a3a]">
                  Active
                </At>
                {r.exp && (
                  <At t={3.8 + i * 0.12} from={{ opacity: 0, scale: 0.7 }} to={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex w-fit items-center rounded-full bg-[#fde8e6] px-2 text-[9px] font-semibold text-[#b42318]">
                    Expired
                  </At>
                )}
              </span>
              <span className="w-fit rounded-md px-2 py-1 text-[9px] font-semibold ring-1 ring-black/10">Renew</span>
            </div>
          ))}
        </div>
      </div>

      {/* Startup scan */}
      <At t={0} out={3.6} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute left-[128px] right-0 top-0 bottom-0 z-20 flex items-center justify-center bg-[#f4f6fa]/80 backdrop-blur-[2px]">
        <div className="w-[260px] rounded-xl bg-white p-4 shadow-xl">
          <p className="text-[11px] font-semibold">Checking memberships…</p>
          <p className="mb-3 text-[9.5px] opacity-55">Flagging subscriptions that have ended</p>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#e8edf5]">
            <Track frames={[[2.4, { width: "0%" }], [3.45, { width: "100%" }]]} className="h-full rounded-full" style={{ background: b.accent }} />
          </div>
        </div>
      </At>

      {/* Renewal */}
      <At t={5.15} out={6.85} from={{ opacity: 0, scale: 0.95 }} to={{ opacity: 1, scale: 1 }} className="absolute left-[220px] top-[86px] z-30 w-[300px] rounded-xl bg-white p-4 shadow-[0_24px_50px_-20px_rgba(11,20,40,0.55)] ring-1 ring-black/5">
        <p className="text-[12px] font-bold">Renew · R. Dela Cruz</p>
        <p className="mb-3 text-[9.5px] opacity-55">Monthly plan · 30 days</p>
        <div className="flex h-[22px] overflow-hidden rounded-md bg-[#eef1f6] text-[9px] font-semibold">
          <span className="flex w-[29%] items-center justify-center bg-[#c7d2e5]">12 left</span>
          <Track frames={[[5.6, { width: "0%" }], [6.3, { width: "71%" }]]} className="flex items-center justify-center overflow-hidden whitespace-nowrap text-white" style={{ background: b.accent }}>
            +30 days
          </Track>
        </div>
        <p className="mt-2 text-[9.5px] opacity-60">Stacks onto the days already left — nothing is lost.</p>
      </At>

      <Toast t={7.7} className="bottom-4 right-4 bg-[#0b1428] text-white">
        <Check size={11} strokeWidth={3} /> K. Lim checked in · 7:02 AM
      </Toast>

      <Cursor moves={[[4.4, 420, 250], [4.95, 597, 107]]} clicks={[5.0]} hideAt={6.0} />
    </div>
  );
}

/* Shared Swing look: grey panels with 1px borders. */
const swingPanel = "rounded-[3px] border border-[#c9c9cf] bg-white";
const swingBtn = "rounded-[3px] border border-[#b5b5bd] bg-gradient-to-b from-white to-[#e4e4e9] px-2.5 py-1 text-[10px]";

/* ───────────────────────── LibraTrack ─────────────────────────
   Books go into the borrowing cart until the 5-loan limit stops the sixth,
   then the loan is confirmed with a 7-day due date and logged. */
export function LibraTrackScene({ b }: SceneProps) {
  const books = ["Noli Me Tángere", "El Filibusterismo", "Intro to Algorithms", "Clean Code", "Database Systems", "Java: The Basics"];
  const addAt = [3.2, 3.75, 4.3, 4.85, 5.4];
  const nav = ["Dashboard", "Books", "Students", "Borrow", "Returns", "Logs"];

  return (
    <div className="absolute inset-0 bg-[#eeeef1] text-[#22242a]">
      <div className="absolute bottom-3 left-3 top-3 w-[104px] space-y-1">
        {nav.map((n) => (
          <div key={n} className={`${swingBtn} w-full`} style={n === "Borrow" ? { background: b.accent, color: "#fff", borderColor: b.accent } : undefined}>
            {n}
          </div>
        ))}
      </div>

      <div className="absolute left-[124px] right-3 top-3 flex items-center gap-2 text-[10px]">
        <span className="opacity-70">Student ID</span>
        <span className={`${swingPanel} flex h-[22px] w-[130px] items-center px-2`}>
          <Typed t={2.55} text="02000-41873" speed={0.04} />
        </span>
        <span className="ml-auto opacity-70">Active loans</span>
        <span className={`${swingPanel} flex h-[22px] w-[44px] items-center justify-center font-bold`}>
          <Count t={7.9} from={12} to={17} d={0.6} />
        </span>
      </div>

      {/* Catalog */}
      <div className={`${swingPanel} absolute left-[124px] top-[40px] w-[250px] overflow-hidden`} style={{ height: 316 }}>
        <div className="border-b border-[#c9c9cf] bg-[#f3f3f6] px-2 py-1.5 text-[9.5px] font-semibold">Catalog</div>
        {books.map((t, i) => (
          <div key={t} className="flex h-[44px] items-center gap-2 border-b border-[#ececf0] px-2 text-[10px]">
            <span className="h-7 w-5 rounded-[2px]" style={{ background: ["#8d889d", "#6d5fd3", "#3f7d6e", "#c27b3e", "#4b6bb0", "#b04b6b"][i] }} />
            <span className="flex-1 truncate">{t}</span>
            <span className={swingBtn}>
              <Plus size={10} className="inline" /> Add
            </span>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div className={`${swingPanel} absolute left-[384px] right-3 top-[40px]`} style={{ height: 316 }}>
        <div className="flex items-center justify-between border-b border-[#c9c9cf] bg-[#f3f3f6] px-2 py-1.5 text-[9.5px] font-semibold">
          <span>Borrowing cart</span>
          <span>
            <Count t={addAt[0]} from={0} to={5} d={addAt[4] - addAt[0] + 0.1} /> / 5
          </span>
        </div>
        <div className="space-y-1.5 p-2">
          {addAt.map((t, i) => (
            <At key={i} t={t + 0.1} from={{ opacity: 0, x: -14 }} to={{ opacity: 1, x: 0 }} className="flex h-[30px] items-center gap-2 rounded-[3px] bg-[#f4f3fb] px-2 text-[10px]">
              <span className="h-5 w-3.5 rounded-[2px]" style={{ background: ["#8d889d", "#6d5fd3", "#3f7d6e", "#c27b3e", "#4b6bb0"][i] }} />
              {books[i]}
            </At>
          ))}
        </div>
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-between">
          <span className="text-[9.5px] opacity-70">
            Due: <b>7 days</b> from today
          </span>
          <span className={swingBtn} style={{ background: b.accent, color: "#fff", borderColor: b.accent }}>
            Confirm borrow
          </span>
        </div>
      </div>

      {/* JOptionPane-style warning */}
      <At t={6.15} out={7.1} from={{ opacity: 0, scale: 0.94 }} to={{ opacity: 1, scale: 1 }} className="absolute left-[190px] top-[120px] z-30 w-[260px] rounded-[4px] border border-[#a9a9b2] bg-[#f4f4f7] shadow-2xl">
        <div className="border-b border-[#c9c9cf] px-2 py-1 text-[9.5px] font-semibold">Borrow limit</div>
        <div className="flex gap-2.5 p-3 text-[10.5px]">
          <CircleAlert size={22} className="shrink-0 text-[#d97706]" />
          <p>This student already has 5 active loans. Return a book first.</p>
        </div>
        <div className="flex justify-end px-3 pb-2.5">
          <span className={swingBtn}>OK</span>
        </div>
      </At>

      <Toast t={7.75} className="bottom-12 right-6 bg-[#22242a] text-white">
        <Check size={11} strokeWidth={3} /> 5 books borrowed · saved to audit log
      </Toast>

      <Cursor
        moves={[
          [2.9, 300, 200],
          [3.15, 345, 82],
          [addAt[1] - 0.05, 345, 126],
          [addAt[2] - 0.05, 345, 170],
          [addAt[3] - 0.05, 345, 214],
          [addAt[4] - 0.05, 345, 258],
          [6.0, 345, 302],
          [7.3, 570, 340],
        ]}
        clicks={[...addAt, 6.05, 7.4]}
        hideAt={8.3}
      />
    </div>
  );
}

/* ───────────────────────── School Library Management System ─────────────────────────
   Finding a copy by floor → section → shelf, then a late return: ₱20/day fine,
   which pushes the borrower to the ₱500 block threshold. */
export function SchoolLibraryScene({ b }: SceneProps) {
  const path = ["Floor 2", "Section B", "Shelf 4", "Copy 3"];
  const spines = ["#8b98b0", "#c7a57a", "#6f8f86", "#b07a7a", "#7d86c4", "#c4b07d", "#7aa3b0", "#a67db0", "#8fa874", "#b0927a", "#7d9bc4", "#c48a7d"];

  return (
    <div className="absolute inset-0 bg-[#eceef2] text-[#1f2633]">
      {/* Location */}
      <div className={`${swingPanel} absolute left-3 top-3 w-[300px] p-3`} style={{ height: 344 }}>
        <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold">
          <MapPin size={12} style={{ color: b.accent }} /> Copy location
        </p>
        <div className="flex flex-wrap items-center gap-1">
          {path.map((p, i) => (
            <At key={p} t={2.6 + i * 0.3} from={{ opacity: 0, x: -8 }} to={{ opacity: 1, x: 0 }} className="flex items-center gap-1 text-[10px]">
              <span className="rounded-[3px] px-1.5 py-0.5 font-semibold" style={i === 3 ? { background: b.accent, color: "#fff" } : { background: "#e7eaf0" }}>
                {p}
              </span>
              {i < 3 && <span className="opacity-40">›</span>}
            </At>
          ))}
        </div>
        {/* Shelf drawing */}
        <div className="mt-4 space-y-2 rounded-[3px] bg-[#f5f1ea] p-2.5">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-end gap-[3px] border-b-4 border-[#b9a68a] pb-0.5">
              {spines.map((c, i) => {
                const target = row === 1 && i === 6;
                return (
                  <Track
                    key={i}
                    frames={
                      target
                        ? [
                            [0, { y: 0, boxShadow: "0 0 0 0 rgba(217,119,6,0)" }],
                            [3.85, { y: 0, boxShadow: "0 0 0 0 rgba(217,119,6,0)" }],
                            [4.2, { y: -8, boxShadow: "0 0 0 3px rgba(217,119,6,0.9)" }],
                          ]
                        : [[0, { y: 0, boxShadow: "0 0 0 0 rgba(217,119,6,0)" }]]
                    }
                    className="w-[18px] rounded-[2px]"
                    style={{ height: 40 + ((i * 7 + row * 5) % 14), background: c }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <At t={4.25} className="mt-3 text-[10px]">
          <b>Florante at Laura</b> · Copy 3 is on Shelf 4, row 2
        </At>
      </div>

      {/* Return */}
      <At t={4.6} from={{ opacity: 0, x: 16 }} to={{ opacity: 1, x: 0 }} className={`${swingPanel} absolute left-[324px] right-3 top-3 p-3`} style={{ height: 344 }}>
        <p className="mb-2.5 text-[10.5px] font-semibold">Return book</p>
        <p className="mb-1 text-[9.5px] opacity-60">Condition</p>
        <div className="mb-3 grid grid-cols-2 gap-1.5 text-[10px]">
          {["Good", "Minor damage", "Major damage", "Lost"].map((c, i) => (
            <span key={c} className="flex items-center gap-1.5">
              <span className="relative h-3 w-3 rounded-full border border-[#8b93a3] bg-white">
                {i === 0 && <At t={5.05} d={0.2} from={{ scale: 0, opacity: 0 }} to={{ scale: 1, opacity: 1 }} className="absolute inset-[2px] rounded-full" style={{ background: b.accent }} />}
              </span>
              {c}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[3px] bg-[#f3f4f7] p-2">
            <p className="text-[9px] opacity-60">Days overdue</p>
            <Count t={5.4} to={6} d={1.2} className="font-head text-[22px] font-bold" />
          </div>
          <div className="rounded-[3px] bg-[#fff6e8] p-2">
            <p className="text-[9px] opacity-60">Fine · ₱20.00/day</p>
            <Count t={5.4} to={120} d={1.2} format={(n) => peso(Math.round(n / 20) * 20)} className="font-head text-[22px] font-bold text-[#b45309]" />
          </div>
        </div>
        <p className="mb-1 mt-3 text-[9.5px] opacity-60">Borrower&apos;s unpaid fines</p>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#e7eaf0]">
          <Track
            frames={[
              [0, { width: "76%", backgroundColor: "#d97706" }],
              [6.8, { width: "76%", backgroundColor: "#d97706" }],
              [7.4, { width: "100%", backgroundColor: "#dc2626" }],
            ]}
            className="h-full rounded-full"
          />
        </div>
        <div className="mt-1 flex justify-between text-[9.5px]">
          <Count t={6.8} from={380} to={500} d={0.6} format={(n) => peso(n)} className="font-semibold" />
          <span className="opacity-60">Block at ₱500.00</span>
        </div>
        <At t={7.6} from={{ opacity: 0, y: 6 }} to={{ opacity: 1, y: 0 }} className="mt-3 flex items-center gap-2 rounded-[3px] bg-[#fdecec] px-2.5 py-2 text-[10px] font-semibold text-[#b91c1c]">
          <Lock size={12} /> Borrowing blocked until fines are settled
        </At>
      </At>

      <Cursor moves={[[4.7, 480, 200], [5.0, 345, 63]]} clicks={[5.05]} hideAt={5.8} />
    </div>
  );
}

/* ───────────────────────── SecureLend ─────────────────────────
   A GCash payment is split Penalty → Interest → Principal, then posted to the
   double-entry ledger, where debits equal credits. FlatLaf dark look. */
export function SecureLendScene({ b }: SceneProps) {
  const buckets = [
    { l: "Penalty", owed: 300, paid: 300, t: 4.0 },
    { l: "Interest", owed: 900, paid: 900, t: 4.65 },
    { l: "Principal", owed: 10000, paid: 3800, t: 5.3 },
  ];
  const ledger = [
    { a: "Cash — GCash", dr: 5000, cr: 0 },
    { a: "Penalty income", dr: 0, cr: 300 },
    { a: "Interest income", dr: 0, cr: 900 },
    { a: "Loans receivable", dr: 0, cr: 3800 },
  ];
  const panel = "rounded-[6px] bg-[#2a2b30] ring-1 ring-white/5";

  return (
    <div className="absolute inset-0 bg-[#1f2023] text-[#e6e7ea]">
      {/* Payment */}
      <div className={`${panel} absolute left-3 top-3 w-[270px] p-3`} style={{ height: 344 }}>
        <p className="text-[10.5px] font-semibold">Record payment</p>
        <p className="mb-3 text-[9.5px] opacity-50">Loan L-0042 · 6-month term</p>
        <p className="mb-1 text-[9px] opacity-55">Amount</p>
        <div className="flex h-[30px] items-center rounded-[5px] bg-[#1c1d20] px-2.5 font-mono text-[13px] ring-1 ring-white/10">
          ₱<Typed t={2.6} text="5,000.00" speed={0.06} />
        </div>
        <p className="mb-1 mt-3 text-[9px] opacity-55">Channel</p>
        <div className="flex gap-1.5">
          {["Cash", "GCash", "Maya", "GoTyme"].map((c) => (
            <Track
              key={c}
              frames={
                c === "GCash"
                  ? [
                      [0, { backgroundColor: "#1c1d20" }],
                      [3.25, { backgroundColor: "#1c1d20" }],
                      [3.4, { backgroundColor: b.accent }],
                    ]
                  : [[0, { backgroundColor: "#1c1d20" }]]
              }
              className="rounded-[5px] px-2 py-1 text-[9.5px] ring-1 ring-white/10"
            >
              {c}
            </Track>
          ))}
        </div>

        <p className="mb-2 mt-4 text-[9px] uppercase tracking-wide opacity-50">Allocation</p>
        {buckets.map((k) => (
          <div key={k.l} className="mb-2.5">
            <div className="mb-1 flex justify-between text-[10px]">
              <span>{k.l}</span>
              <Count t={k.t} to={k.paid} d={0.55} format={(n) => peso(n)} className="font-mono opacity-80" />
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#1c1d20]">
              <Track frames={[[k.t, { width: "0%" }], [k.t + 0.55, { width: `${(k.paid / k.owed) * 100}%` }]]} className="h-full rounded-full" style={{ background: b.accent }} />
            </div>
          </div>
        ))}
        <At t={5.95} className="mt-1 text-[9px] opacity-55">
          Penalty → Interest → Principal
        </At>
      </div>

      {/* Ledger */}
      <At t={6.1} from={{ opacity: 0, x: 18 }} to={{ opacity: 1, x: 0 }} className={`${panel} absolute left-[294px] right-3 top-3 p-3`} style={{ height: 344 }}>
        <p className="mb-2.5 text-[10.5px] font-semibold">Journal entry</p>
        <div className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-white/10 pb-1.5 text-[9px] uppercase tracking-wide opacity-50">
          <span>Account</span>
          <span className="text-right">Debit</span>
          <span className="text-right">Credit</span>
        </div>
        {ledger.map((r, i) => (
          <At key={r.a} t={6.3 + i * 0.18} className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-white/5 py-2 font-mono text-[10px]">
            <span className="font-ui" style={{ paddingLeft: r.cr ? 12 : 0 }}>
              {r.a}
            </span>
            <span className="text-right">{r.dr ? peso(r.dr) : ""}</span>
            <span className="text-right">{r.cr ? peso(r.cr) : ""}</span>
          </At>
        ))}
        <At t={7.2} className="grid grid-cols-[1.6fr_1fr_1fr] py-2 font-mono text-[10.5px] font-bold">
          <span className="font-ui">Total</span>
          <span className="text-right">{peso(5000)}</span>
          <span className="text-right">{peso(5000)}</span>
        </At>
        <At t={7.55} from={{ opacity: 0, scale: 0.9 }} to={{ opacity: 1, scale: 1 }} className="mt-2 flex items-center gap-2 rounded-[5px] px-3 py-2.5 text-[10.5px] font-semibold" style={{ background: "rgba(34,197,94,0.14)", color: "#4ade80" }}>
          <ShieldCheck size={14} /> Balanced — debits equal credits
        </At>
        <At t={8.2} className="mt-3 text-[9.5px] opacity-60">
          Fully repaid loans raise the borrower&apos;s credit limit.
        </At>
      </At>
    </div>
  );
}

/* ───────────────────────── Basic LibraTrack ─────────────────────────
   Admin login (password stored as a SHA-256 hash), the dashboard counters,
   and a late return charged 5% of the book's price per day. */
export function BasicLibraTrackScene({ b }: SceneProps) {
  const hash = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
  const metrics = [
    { l: "Books", n: 1248 },
    { l: "Borrowers", n: 386 },
    { l: "Active loans", n: 74 },
    { l: "Overdue", n: 9 },
  ];

  return (
    <div className="absolute inset-0 bg-[#f0f2f5] text-[#1f2328]">
      {/* Login */}
      <At t={0} out={4.95} d={0.01} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0 flex items-center justify-center">
        <div className="w-[300px] border border-[#c8ccd2] bg-white p-5 shadow-sm">
          <p className="mb-3 flex items-center gap-2 text-[13px] font-bold" style={{ color: b.brand }}>
            <Lock size={14} /> Administrator login
          </p>
          <p className="mb-1 text-[9.5px] opacity-60">Username</p>
          <div className="mb-2.5 flex h-[24px] items-center border border-[#adb3bb] px-2 text-[11px]">
            <Typed t={2.6} text="admin" speed={0.07} />
          </div>
          <p className="mb-1 text-[9.5px] opacity-60">Password</p>
          <div className="mb-3 flex h-[24px] items-center border border-[#adb3bb] px-2 text-[11px] tracking-[0.2em]">
            <Typed t={3.05} text="••••••••" speed={0.06} />
          </div>
          <div className="mb-3 rounded-[2px] bg-[#f3f6f9] p-2">
            <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold opacity-60">
              <Hash size={10} /> Stored as SHA-256
            </p>
            <p className="break-all font-mono text-[8.5px] leading-snug" style={{ color: b.brand }}>
              <Typed t={3.6} text={hash} speed={0.008} />
            </p>
          </div>
          <span className="flex h-[26px] items-center justify-center text-[11px] font-semibold text-white" style={{ background: b.brand }}>
            Login
          </span>
        </div>
      </At>

      {/* Dashboard */}
      <At t={5.0} d={0.45} from={{ opacity: 0 }} to={{ opacity: 1 }} className="absolute inset-0">
        <div className="absolute bottom-0 left-0 top-0 w-[120px] pt-3" style={{ background: b.brand }}>
          {["Dashboard", "Books", "Borrowers", "Loans", "Payments"].map((n, i) => (
            <div key={n} className="px-3 py-2 text-[10px]" style={i === 0 ? { background: "rgba(255,255,255,0.14)", color: "#fff", fontWeight: 600 } : { color: "rgba(232,240,247,0.65)" }}>
              {n}
            </div>
          ))}
        </div>
        <div className="absolute left-[136px] right-4 top-3">
          <p className="mb-2.5 text-[13px] font-bold">Dashboard</p>
          <div className="grid grid-cols-4 gap-2">
            {metrics.map((m, i) => (
              <div key={m.l} className="border border-[#d4d8de] bg-white p-2.5">
                <p className="text-[9px] opacity-60">{m.l}</p>
                <Count t={5.3 + i * 0.08} to={m.n} d={1} className="font-head text-[20px] font-bold" />
              </div>
            ))}
          </div>
          <div className="mt-3 border border-[#d4d8de] bg-white">
            <div className="grid grid-cols-[1.6fr_0.9fr_1fr_1.1fr] bg-[#eef1f5] px-2.5 py-1.5 text-[9px] font-semibold opacity-70">
              <span>Book</span>
              <span>Price</span>
              <span>Returned</span>
              <span>Fine (5%/day)</span>
            </div>
            {[
              { t: "Data Structures", p: 450, late: 0 },
              { t: "Philippine History", p: 300, late: 3 },
              { t: "Calculus I", p: 520, late: 0 },
            ].map((r, i) => (
              <div key={r.t} className="relative grid grid-cols-[1.6fr_0.9fr_1fr_1.1fr] items-center border-t border-[#e6e9ee] px-2.5 py-2 text-[10px]">
                {r.late > 0 && (
                  <Track
                    frames={[
                      [0, { opacity: 0 }],
                      [6.6, { opacity: 0 }],
                      [6.9, { opacity: 1 }],
                    ]}
                    className="absolute inset-0 bg-[#fff6e5]"
                  />
                )}
                <span className="relative">{r.t}</span>
                <span className="relative">{peso(r.p)}</span>
                <span className="relative" style={r.late ? { color: "#b45309", fontWeight: 600 } : { opacity: 0.6 }}>
                  {r.late ? `${r.late} days late` : "On time"}
                </span>
                <span className="relative font-semibold">
                  {r.late ? <Count t={7.0} to={r.p * 0.05 * r.late} d={0.9} format={(n) => peso(n)} /> : <span className="opacity-40">—</span>}
                </span>
                {i === 1 && (
                  <At t={7.5} className="absolute -bottom-7 right-2 z-10 rounded-[3px] bg-[#1f2328] px-2 py-1 text-[9px] text-white">
                    {peso(300)} × 5% × 3 days
                  </At>
                )}
              </div>
            ))}
          </div>
        </div>
      </At>

      <Toast t={8.3} className="bottom-4 right-4 bg-white" style={{ color: b.brand }}>
        <Check size={11} strokeWidth={3} /> Fine recorded · payment pending
      </Toast>
      <Cursor moves={[[4.2, 420, 300], [4.55, 330, 296]]} clicks={[4.6]} hideAt={4.95} />
    </div>
  );
}
