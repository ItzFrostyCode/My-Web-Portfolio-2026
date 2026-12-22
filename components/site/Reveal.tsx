"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Gentle fade-and-rise as a block scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Same fade-and-rise as Reveal, but pure CSS: it plays from the very first paint instead of
 * waiting for JavaScript. Use it for content that's on screen when a page opens (page heroes),
 * so it shows up quickly even on slow mobile connections.
 */
export function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`rise-in ${className}`} style={{ "--d": `${delay}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** Small "● LABEL" eyebrow used above section headings. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
        {children}
      </span>
    </div>
  );
}
