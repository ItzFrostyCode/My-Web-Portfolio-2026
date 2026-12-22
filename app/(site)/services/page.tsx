import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Rise } from "@/components/site/Reveal";
import { LiquidGradient } from "@/components/site/LiquidGradient";
import { Shot } from "@/components/site/Shot";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Collaborate } from "@/components/site/Collaborate";
import { ContactCta } from "@/components/site/ContactCta";

export const metadata: Metadata = {
  title: "Services — Joshua Arabejo",
  description:
    "Websites, management systems, UI/UX prototypes, and brand basics — plus how Joshua works and the ways you can work together.",
};

const JUMP = [
  { href: "#services", label: "01 Overview" },
  { href: "#process", label: "02 How I Work" },
  { href: "#collaborate", label: "03 Ways to Collaborate" },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1200px] px-6 pb-10 pt-10 lg:px-10 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Rise className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                Services · Focus areas
              </span>
            </div>
            <h1 className="mb-5 text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[60px]">
              Friendly websites &amp; systems that just work.
            </h1>
            <p className="mb-8 max-w-lg text-[16px] leading-relaxed text-muted sm:text-[17px]">
              I build responsive websites, management systems, and web or desktop apps — designed first, so
              they&apos;re easy for your team and your customers to use.
            </p>
            <div className="flex flex-nowrap gap-2 sm:gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-graphite whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium text-paper transition hover:bg-leaf-deep"
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#collaborate"
                className="inline-flex items-center rounded-full border border-outline bg-surface whitespace-nowrap px-4 py-2.5 text-[13px] sm:px-5 sm:py-3 sm:text-[14px] font-medium transition hover:border-leaf hover:text-leaf-deep"
              >
                <span className="sm:hidden">Work together</span>
                <span className="hidden sm:inline">Ways to work together</span>
              </a>
            </div>
          </Rise>
          <Rise delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
              <LiquidGradient />
              <div className="absolute inset-[6%]">
                <Shot fit src="/media/projects/vccc-management-system.jpg" alt="VCCC Management System" sizes="(min-width: 1024px) 560px, 90vw" />
              </div>
            </div>
          </Rise>
        </div>

        <nav aria-label="On this page" className="mt-12 flex flex-wrap gap-2 border-t border-outline pt-6">
          {JUMP.map((j, i) => (
            <a
              key={j.href}
              href={j.href}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                i === 0 ? "bg-leaf-soft text-leaf-deep" : "bg-surface-low text-muted hover:bg-leaf-soft hover:text-leaf-deep"
              }`}
            >
              {j.label}
            </a>
          ))}
        </nav>
      </section>

      <Services />
      <Process />
      <Collaborate />
      <ContactCta eyebrow="Open for projects & internships" title="Have a project or role in mind?" compact />
    </main>
  );
}
