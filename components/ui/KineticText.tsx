import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
  /** Force a line break after the word at this index on screens narrower than `sm`. */
  mobileBreakAfter?: number;
}

/**
 * Animates a headline letter-by-letter with a cinematic mask-reveal.
 * Pure CSS (see .kinetic-letter in globals.css): the animation starts on first
 * paint and never waits for JavaScript to load, so slow connections still see it.
 */
export function KineticText({
  text,
  className,
  as: Tag = "h1",
  mobileBreakAfter,
}: KineticTextProps) {
  let letterIndex = 0;

  return (
    <Tag className={cn("flex flex-wrap gap-x-[0.28em]", className)} aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="contents">
          <span className="flex overflow-hidden pb-[0.06em]">
            {word.split("").map((ch, ci) => (
              <span
                key={ci}
                className="kinetic-letter will-transform"
                style={{ "--d": `${0.25 + letterIndex++ * 0.045}s` } as CSSProperties}
                aria-hidden
              >
                {ch}
              </span>
            ))}
          </span>
          {wi === mobileBreakAfter && (
            <span aria-hidden className="h-0 basis-full sm:hidden" />
          )}
        </span>
      ))}
    </Tag>
  );
}
