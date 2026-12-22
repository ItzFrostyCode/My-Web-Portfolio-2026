import type { Metadata } from "next";
import { Rise } from "@/components/site/Reveal";
import { WorkCatalog } from "@/components/site/WorkCatalog";
import { ContactCta } from "@/components/site/ContactCta";

export const metadata: Metadata = {
  title: "Portfolio — Joshua Arabejo",
  description:
    "Websites, management systems, and desktop apps Joshua Arabejo has built for clients, his school, and himself.",
};

export default function WorkPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-16">
        <Rise className="mb-10 grid grid-cols-1 items-end gap-6 border-b border-outline pb-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Things I&apos;ve built</span>
            </div>
            <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[60px]">
              Portfolio.
            </h1>
          </div>
          <p className="text-pretty text-[16px] leading-relaxed text-muted lg:col-span-5 lg:pb-2">
            Client websites, school systems, and my own builds — each one made for real people with a real
            problem to solve.
          </p>
        </Rise>
        <WorkCatalog />
      </section>

      <ContactCta eyebrow="Open for projects & internships" title="Want to build something together?" compact />
    </main>
  );
}
