import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "@/content/achievements";
import { Eyebrow, Reveal } from "./Reveal";
import { Shot } from "./Shot";
import { RANK_STYLE } from "./rank-style";

/** "December 11, 2024" → "2024", so every card shows its date the same way. */
const yearOf = (date: string) => date.match(/\d{4}/)?.[0] ?? date;

/** Home's achievements strip: every award as a small card, linking to /achievements. */
export function AchievementsPreview() {
  const champions = achievements.filter((a) => a.rank === "Champion").length;

  return (
    <section id="achievements" className="mx-auto max-w-[1200px] border-t border-outline px-6 py-16 lg:px-10 lg:py-24">
      <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <Eyebrow>Achievements</Eyebrow>
          <h2 className="text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
            {champions === 2 ? "Two-time" : `${champions}×`} UI/UX Design Champion
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
            Mostly UI/UX design contests at STI College Davao, plus one coding challenge with my team.
          </p>
        </div>
        <Link
          href="/achievements"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 border-b border-graphite pb-1 text-[14px] font-medium transition-colors hover:border-leaf hover:text-leaf-deep"
        >
          All achievements <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Reveal>

      <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {achievements.map((a, i) => {
          const style = RANK_STYLE[a.rank];
          const Icon = style.Icon;
          return (
            <li key={a.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href="/achievements"
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-outline bg-surface transition-colors hover:border-leaf"
                >
                  {a.image && (
                    <div className="relative aspect-[4/3] border-b border-outline bg-tint-sand">
                      <div className="absolute inset-[7%]">
                        <Shot fit src={a.image} alt={`${a.title} certificate`} sizes="(min-width: 768px) 340px, 90vw" />
                      </div>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className={`mb-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold ${style.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {a.rank}
                    </span>
                    <h3 className="text-balance mb-1 text-[18px] font-medium leading-snug tracking-[-0.02em]">{a.short}</h3>
                    <p className="mt-auto pt-1 text-[14px] text-muted">
                      {a.team ? `With team ${a.team}` : a.organizer}, {yearOf(a.date)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
