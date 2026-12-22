import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Rise } from "@/components/site/Reveal";
import { Faq } from "@/components/site/Faq";
import { contact } from "@/content/site";
import { socials } from "@/content/socials";

export const metadata: Metadata = {
  title: "Contact — Joshua Arabejo",
  description:
    "Have a website, system, or role in mind? Message Joshua Arabejo — he usually replies within a day.",
};

const handle = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ContactPage() {
  const s = Object.fromEntries(socials.map((x) => [x.id, x.href]));
  const rows = [
    { label: "Write to", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Messenger", value: "m.me/joshua.a.arabejo", href: contact.messenger },
    s.github && { label: "GitHub", value: handle(s.github), href: s.github },
    s.linkedin && { label: "LinkedIn", value: "Joshua Arabejo", href: s.linkedin },
    s.facebook && { label: "Facebook", value: handle(s.facebook), href: s.facebook },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <main>
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          <Rise className="lg:col-span-6 lg:border-r lg:border-outline lg:pr-12">
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-leaf">Let&apos;s connect</p>
            <h1 className="mb-6 text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[54px]">
              Got a project in mind or an opportunity to share? Let&apos;s talk.
            </h1>
            <p className="mb-6 max-w-lg text-[16px] leading-relaxed text-muted sm:text-[17px]">
              Whether you need a website, a system to replace the paperwork, or a junior developer for your
              team — I&apos;m always happy to chat. No tech words needed.
            </p>
            <p className="mb-8 flex items-center gap-2 text-[14px] font-medium text-leaf-deep">
              <span className="status-dot h-2 w-2 rounded-full bg-leaf" /> Usually replies within a day
            </p>
            <a
              href={contact.messenger}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-3.5 text-[15px] font-medium text-paper transition hover:bg-leaf-deep active:scale-95"
            >
              Send a quick message <ArrowUpRight className="h-4 w-4" />
            </a>
          </Rise>

          <Rise delay={0.1} className="lg:col-span-6 lg:pl-12">
            <ul className="border-t border-outline">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target={r.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-outline px-1 py-5 transition-colors hover:bg-leaf-soft/50"
                  >
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{r.label}</span>
                      <span className="block truncate font-head text-[19px] font-medium tracking-[-0.01em] sm:text-[21px]">{r.value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-faint transition-colors group-hover:text-leaf-deep" />
                  </a>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 border-b border-outline px-1 py-5">
                <span>
                  <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Location</span>
                  <span className="block font-head text-[19px] font-medium sm:text-[21px]">Davao City, PH · UTC+8</span>
                </span>
                <MapPin className="h-5 w-5 text-faint" />
              </li>
              <li className="flex items-center justify-between gap-4 border-b border-outline px-1 py-5">
                <span>
                  <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Current status</span>
                  <span className="block font-head text-[19px] font-medium sm:text-[21px]">Open to projects &amp; junior roles</span>
                </span>
                <span className="status-dot h-2.5 w-2.5 rounded-full bg-leaf" />
              </li>
            </ul>
          </Rise>
        </div>
      </section>

      <Faq />
    </main>
  );
}
