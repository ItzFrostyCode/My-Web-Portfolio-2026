"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Numbered list of what a project can do, in two columns from tablet up.
 * On phones only the first few show, with a "Show all" toggle, so the page stays short.
 */
export function DeliveryList({ items, limit = 4 }: { items: string[]; limit?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const extra = items.length - limit;

  return (
    <div>
      <ol id={id} className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
        {items.map((d, i) => (
          <li
            key={d}
            className={`gap-4 border-t border-outline py-5 ${i >= limit && !open ? "hidden md:flex" : "flex"}`}
          >
            <span className="w-6 shrink-0 pt-px font-head text-[13px] font-semibold tabular-nums text-leaf-deep">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="min-w-0 text-[15px] leading-relaxed sm:text-[16px]">{d}</p>
          </li>
        ))}
      </ol>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="mt-2 inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-low px-4 text-[14px] font-medium transition-colors hover:bg-leaf-soft hover:text-leaf-deep md:hidden"
        >
          {open ? "Show less" : `Show all ${items.length}`}
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
