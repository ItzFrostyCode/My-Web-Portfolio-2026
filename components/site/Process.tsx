"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, Sparkles, UserRound } from "lucide-react";
import { contact, steps } from "@/content/site";
import { Eyebrow, Reveal } from "./Reveal";

const STEP_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

type Step = (typeof steps)[number];

/** "Joshua + You" card: who's on this step and which skills/agents are helping. */
function HelperCard({ step, stepKey, compact = false }: { step: Step; stepKey: number; compact?: boolean }) {
  return (
    <div className="rounded-[24px] bg-tint-sage p-3 sm:rounded-[28px] sm:p-5">
      <div className="rounded-[18px] bg-surface p-4 shadow-[0_10px_40px_-20px_rgba(17,21,20,0.25)] sm:rounded-[22px] sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-[14px] font-semibold">Joshua + You</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={step.status}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft px-3 py-1 text-[12px] font-semibold text-leaf-deep"
            >
              <span className="status-dot h-1.5 w-1.5 rounded-full bg-leaf" />
              {step.status}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="flex min-h-[116px] flex-col justify-between gap-3 rounded-2xl bg-surface-low p-3.5 sm:p-4 lg:aspect-[5/4]">
            <Image
              src="/media/avatar.jpg"
              alt=""
              width={96}
              height={96}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-surface sm:h-12 sm:w-12"
            />
            <div>
              <p className="text-[13px] font-semibold">Joshua</p>
              <p className="text-[12px] leading-snug text-muted">Makes every call</p>
            </div>
          </div>
          <div className="flex min-h-[116px] flex-col justify-between gap-3 rounded-2xl bg-tint-mint p-3.5 sm:p-4 lg:aspect-[5/4]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-leaf-deep sm:h-12 sm:w-12">
              <UserRound className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <div>
              <p className="text-[13px] font-semibold">You</p>
              <p className="text-[12px] leading-snug text-muted">Shares ideas &amp; feedback</p>
            </div>
          </div>
        </div>

        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
          <Sparkles className="h-3.5 w-3.5 text-leaf" /> Helping on this step
        </p>
        <div className={compact ? "" : "min-h-[204px]"}>
          <AnimatePresence mode="wait">
            <motion.ul
              key={stepKey}
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              className="space-y-2"
            >
              {step.helpers.map((h) => (
                <motion.li
                  key={h.name}
                  variants={{
                    hidden: { opacity: 0, x: 12 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.35, ease } },
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-outline px-3 py-2.5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf-deep">
                    <Bot className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold">{h.name}</span>
                    <span className="block text-[12px] leading-snug text-muted">{h.note}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);

  // Gently walk through the steps until the visitor takes over.
  // Only on desktop: on phones/tablets the card sits inside the open step,
  // so auto-advancing would make the page jump while someone is reading.
  useEffect(() => {
    if (hold) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, hold]);

  const step = steps[active];

  return (
    <section id="process" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Eyebrow>Process</Eyebrow>
      <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
        <h2 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">
          How I work
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-muted">
          Five simple steps from &ldquo;I have an idea&rdquo; to &ldquo;it&apos;s live.&rdquo; Along the way
          I lean on my own set of AI skills and agents — they help me move faster and catch mistakes,
          while I stay in charge of every decision.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Steps */}
        <Reveal className="lg:col-span-6">
          <ol onMouseEnter={() => setHold(true)} className="border-t border-outline">
            {steps.map((s, i) => {
              const isOn = i === active;
              return (
                <li key={s.title} className="relative border-b border-outline">
                  <button
                    type="button"
                    aria-expanded={isOn}
                    onClick={() => {
                      setHold(true);
                      setActive(i);
                    }}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className={`font-mono text-[12px] tabular-nums ${isOn ? "text-leaf" : "text-faint"}`}>
                      0{i + 1}
                    </span>
                    <span
                      className={`flex-1 font-head text-[22px] font-medium tracking-[-0.02em] transition-colors sm:text-[24px] ${
                        isOn ? "text-graphite" : "text-muted hover:text-graphite"
                      }`}
                    >
                      {s.title}
                    </span>
                    {isOn ? (
                      <ArrowRight className="h-5 w-5 text-leaf" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 text-faint" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOn && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-8 text-[15px] leading-relaxed text-muted">{s.body}</p>
                        {i === 0 && (
                          <a
                            href={contact.messenger}
                            target="_blank"
                            rel="noreferrer"
                            className="mb-6 ml-8 inline-flex items-center gap-1.5 border-b border-graphite pb-0.5 text-[13px] font-medium hover:border-leaf hover:text-leaf-deep"
                          >
                            Say hi on Messenger <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {/* Phones & tablets: show the card right here, under the open step. */}
                        <div className="pb-6 lg:hidden">
                          <HelperCard step={s} stepKey={i} compact />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {isOn && !hold && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute -bottom-px left-0 hidden h-px origin-left bg-leaf lg:block"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      style={{ width: "100%" }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Desktop: card sticks beside the list */}
        <Reveal delay={0.1} className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
          <HelperCard step={step} stepKey={active} />
          <div className="flex items-center justify-between pt-4 text-[13px] font-medium">
            <span>
              0{active + 1} / {step.title}
            </span>
            <span className="text-muted">Human-led · AI-assisted</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
