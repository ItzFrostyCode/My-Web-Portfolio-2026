"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, MessageCircle, Sparkles, Zap } from "lucide-react";
import { strengths } from "@/content/about";

const ICONS = [Zap, Layers, Sparkles, MessageCircle];

/** "Why work with me" — pill tabs with one detail card. */
export function StrengthTabs() {
  const [active, setActive] = useState(0);
  const s = strengths[active];
  const Icon = ICONS[active];

  return (
    <div className="mx-auto max-w-3xl">
      {/* One row: swipeable on phones (no visible scrollbar), centred on wider screens */}
      <div
        className="no-scrollbar -mx-6 mb-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0"
        role="tablist"
        aria-label="Why work with me"
      >
        {strengths.map((t, i) => (
          <button
            key={t.tab}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            }}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
              i === active ? "bg-graphite text-paper" : "bg-surface-low text-muted hover:bg-tint-mint hover:text-graphite"
            }`}
          >
            {t.tab}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-3xl border border-outline bg-surface p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-5"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf-soft text-leaf-deep">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="mb-1 text-[20px] font-medium tracking-[-0.02em] sm:text-[22px]">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
