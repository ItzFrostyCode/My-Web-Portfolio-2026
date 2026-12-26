"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contact } from "@/content/site";
import { socials } from "@/content/socials";
import { scrollToSection } from "@/lib/scroll";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Achievements", href: "/achievements" },
      { label: "Services", href: "/services" },
      { label: "Process", href: "/services#process" },
    ],
  },
  {
    title: "Working together",
    links: [
      { label: "Packages", href: "/services#collaborate" },
      { label: "FAQ", href: "/contact#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const SOCIALS = socials.filter((s) => ["github", "linkedin", "facebook", "youtube"].includes(s.id));

/** Footer: name, email & socials on the left; two link columns; then © and back-to-top. */
export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 pb-10 pt-20 lg:px-10">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6 md:pr-10">
          <Link href="/" className="inline-block w-fit">
            <span className="relative font-head text-[26px] font-bold tracking-[-0.03em] sm:text-[30px]">
              Joshua Wayman A. Arabejo
              <span aria-hidden="true" className="absolute -right-3 top-1.5 h-2 w-2 rounded-full bg-leaf" />
            </span>
          </Link>
          <a
            href={`mailto:${contact.email}`}
            className="mt-6 block w-fit border-b border-graphite/30 pb-0.5 text-[16px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
          >
            {contact.email}
          </a>
          {/* Always one row, so even 320px fits.
              Phones/tablets (<1024px): even, compact row. Desktop: normal pills; the arrow only shows on xl. */}
          <ul className="mt-5 flex gap-1.5 lg:gap-2">
            {SOCIALS.map((s) => (
              <li key={s.id} className="min-w-0 flex-1 lg:flex-none">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-outline bg-surface px-1.5 py-2 text-[12px] font-medium transition-colors hover:border-leaf hover:bg-leaf-soft hover:text-leaf-deep lg:w-auto lg:px-3.5 lg:py-1.5 lg:text-[13px]"
                >
                  {s.label} <ArrowUpRight className="hidden h-3.5 w-3.5 xl:block" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-3">
            <p className="mb-5 text-[16px] text-muted">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[17px] text-graphite transition-colors hover:text-leaf-deep">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex items-center justify-between gap-6 border-t border-outline pt-6 text-[15px]">
        <span className="text-muted">© 2026 Joshua Wayman A. Arabejo. All rights reserved.</span>
        {/* Phones: just a round up-arrow button. Wider screens: "Back to top" with the arrow. */}
        <button
          type="button"
          onClick={() => scrollToSection("top")}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline bg-surface text-graphite transition-colors hover:border-leaf hover:text-leaf-deep sm:h-auto sm:w-auto sm:gap-1 sm:whitespace-nowrap sm:rounded-none sm:border-0 sm:bg-transparent"
        >
          <span className="hidden sm:inline">Back to top</span>
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
