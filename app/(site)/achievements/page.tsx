import type { Metadata } from "next";
import { Award, Calendar, MapPin, Maximize2, Medal, Trophy, Users } from "lucide-react";
import { achievements } from "@/content/achievements";
import { Reveal, Rise } from "@/components/site/Reveal";
import { Shot } from "@/components/site/Shot";
import { ContactCta } from "@/components/site/ContactCta";

export const metadata: Metadata = {
  title: "Achievements — Joshua Arabejo",
  description:
    "Competition wins and recognitions: two-time UI/UX Design Champion at STI College Davao and 2nd Runner Up in Codefest.",
};

const RANK_STYLE = {
  Champion: { Icon: Trophy, badge: "bg-[#fef3c7] text-[#92400e]", ring: "bg-[#fde68a]" },
  "1st Runner Up": { Icon: Medal, badge: "bg-[#e5e7eb] text-[#374151]", ring: "bg-[#d1d5db]" },
  "2nd Runner Up": { Icon: Medal, badge: "bg-[#fde2cf] text-[#9a3412]", ring: "bg-[#fdba74]" },
} as const;

export default function AchievementsPage() {
  const champions = achievements.filter((a) => a.rank === "Champion").length;
  const podiums = achievements.length - champions;

  const stats = [
    { value: "3+", label: "Years", sub: "Building web applications" },
    { value: `${champions}×`, label: "Champion", sub: "UI/UX design competitions" },
    { value: `${podiums}×`, label: "2nd Runner Up", sub: "Codefest, with my team" },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-6 pb-12 pt-10 lg:px-10 lg:pt-16">
        <Rise className="grid grid-cols-1 items-end gap-6 border-b border-outline pb-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Wins & recognition</span>
            </div>
            <h1 className="text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[60px]">Achievements.</h1>
          </div>
          <p className="text-pretty text-[16px] leading-relaxed text-muted lg:col-span-5 lg:pb-2">
            A few proud moments from school competitions — mostly UI/UX design, plus one coding challenge with my
            team.
          </p>
        </Rise>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 pt-10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className={`h-full rounded-[24px] p-6 sm:p-7 ${i === 0 ? "bg-tint-mint" : "bg-surface-low"}`}>
                <p className="font-head text-[44px] font-semibold leading-none tracking-[-0.04em]">{s.value}</p>
                <p className="mt-3 text-[16px] font-semibold">{s.label}</p>
                <p className="text-[14px] text-muted">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* List */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 lg:px-10 lg:pb-24">
        <ol className="space-y-6">
          {achievements.map((a, i) => {
            const style = RANK_STYLE[a.rank];
            const Icon = style.Icon;
            return (
              <li key={a.id}>
                <Reveal delay={0.04 * i}>
                  <article className="grid grid-cols-1 gap-8 rounded-[28px] border border-outline bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${style.badge}`}>
                          <Icon className="h-4 w-4" /> {a.rank}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                          <Calendar className="h-3.5 w-3.5" /> {a.date}
                        </span>
                      </div>
                      <h2 className="mb-2 text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[34px]">{a.title}</h2>
                      <p className="mb-1 text-[15px] font-medium text-leaf-deep">{a.event}</p>
                      <p className="mb-5 text-[14px] text-muted">{a.organizer}</p>
                      {a.theme && (
                        <p className="mb-5 border-l-2 border-leaf pl-4 text-[14.5px] italic leading-relaxed text-muted">
                          Theme: &ldquo;{a.theme}&rdquo;
                        </p>
                      )}
                      <p className="mb-6 text-[16px] leading-relaxed">{a.body}</p>
                      <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-muted">
                        {a.team && (
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-4 w-4" /> Team: {a.team}
                          </span>
                        )}
                        {a.venue && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" /> {a.venue}
                          </span>
                        )}
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {a.tags.map((t) => (
                          <li key={t} className="rounded-full bg-surface-low px-3 py-1 text-[12.5px] font-medium">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certificate */}
                    <div className="lg:col-span-5">
                      {a.image ? (
                        <a
                          href={a.image}
                          target="_blank"
                          rel="noreferrer"
                          className="group relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-tint-sand"
                          aria-label={`Open the ${a.title} certificate`}
                        >
                          <div className="absolute inset-[5%] transition-transform duration-500 group-hover:scale-[1.02]">
                            <Shot fit src={a.image} alt={`${a.title} certificate`} sizes="(min-width: 1024px) 440px, 90vw" />
                          </div>
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-[12px] font-medium backdrop-blur">
                            <Maximize2 className="h-3.5 w-3.5" /> View certificate
                          </span>
                        </a>
                      ) : (
                        <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-3 overflow-hidden rounded-[22px] bg-surface-low text-center">
                          <span className={`absolute h-40 w-40 rounded-full opacity-40 blur-2xl ${style.ring}`} aria-hidden="true" />
                          <span className={`relative inline-flex h-20 w-20 items-center justify-center rounded-full ${style.badge}`}>
                            <Icon className="h-10 w-10" />
                          </span>
                          <span className="relative text-[13px] font-medium text-muted">{a.rank} · {a.date}</span>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 flex items-center justify-center gap-2 text-[13px] text-muted">
          <Award className="h-4 w-4" /> All awarded by STI College Davao.
        </p>
      </section>

      <ContactCta eyebrow="Open for projects & internships" title={"Let's build something\nworth winning."} compact />
    </main>
  );
}
