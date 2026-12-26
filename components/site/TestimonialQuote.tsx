import { Quote } from "lucide-react";
import { testimonials } from "@/content/testimonials";

/** The featured client quote (first testimonial). Used on Home and the Services page. */
export function TestimonialQuote({ className = "" }: { className?: string }) {
  const t = testimonials[0];
  if (!t) return null;

  return (
    <figure
      className={`flex flex-col gap-6 rounded-[28px] border border-outline bg-surface p-7 sm:flex-row sm:items-center sm:p-9 ${className}`}
    >
      <Quote className="h-8 w-8 shrink-0 text-leaf" aria-hidden="true" />
      <blockquote className="flex-1 text-[17px] leading-relaxed sm:text-[19px]">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="shrink-0 sm:w-56 sm:border-l sm:border-outline sm:pl-6">
        <p className="text-[14px] font-semibold">{t.author}</p>
        <p className="text-[13px] text-muted">{t.organization}</p>
        {t.metric && (
          <p className="mt-2 inline-flex rounded-full bg-leaf-soft px-3 py-1 text-[12px] font-semibold text-leaf-deep">
            {t.metric}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
