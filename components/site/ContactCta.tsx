import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content/site";
import { LiquidGradient } from "./LiquidGradient";
import { Reveal } from "./Reveal";

export function ContactCta({
  eyebrow = "Open for projects & roles",
  title = "Let's talk.",
  compact = false,
}: {
  eyebrow?: string;
  title?: string;
  /** Smaller heading for longer titles. Use "\n" in `title` for a manual line break. */
  compact?: boolean;
}) {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-6 py-10 lg:px-10 lg:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px]">
          <LiquidGradient fadeLeft />
          <div className="relative px-5 py-16 sm:px-14 sm:py-24 lg:px-20 lg:py-28">
            <div className="mb-6 flex items-start gap-2.5">
              <span className="status-dot mt-[5px] h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase leading-snug tracking-[0.1em] sm:text-[13px]">
                {eyebrow}
              </span>
            </div>
            <h2
              className={
                compact
                  ? "mb-10 max-w-4xl whitespace-pre-line text-balance text-[40px] font-medium leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[72px]"
                  : "mb-10 text-[64px] font-medium leading-[0.95] tracking-[-0.05em] sm:text-[104px] lg:text-[136px]"
              }
            >
              {title}
            </h2>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
              <a
                href={contact.messenger}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-6 rounded-full bg-graphite px-7 py-4 text-[16px] font-medium text-paper transition hover:bg-leaf-deep active:scale-95"
              >
                Send me a message <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="max-w-full border-b border-graphite pb-1 text-[14px] font-medium [overflow-wrap:anywhere] transition-colors hover:border-leaf-deep hover:text-leaf-deep sm:text-[16px]"
              >
                {contact.email}
              </a>
            </div>
            <p className="mt-8 max-w-sm text-[14px] text-muted">
              I usually reply within a day. No pressure, no jargon — just tell me what you have in mind.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
