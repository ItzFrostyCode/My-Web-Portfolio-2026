"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserCheck, Building2, Code2, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { projects } from "@/content/projects";
import { lenisInstance } from "@/components/providers/SmoothScroll";

type PersonaKey = "client" | "business" | "recruiter";

interface PersonaConfig {
  id: PersonaKey;
  label: string;
  badge: string;
  icon: typeof UserCheck;
  headline: string;
  description: string;
  benefits: string[];
  ctaText: string;
  ctaTarget: string;
  recommendedProjects: { title: string; id: string }[];
}

const personas: Record<PersonaKey, PersonaConfig> = {
  client: {
    id: "client",
    label: "For Clients",
    badge: "Websites & Web Apps",
    icon: UserCheck,
    headline: "Need a website or web app built?",
    description:
      "I build fast, responsive websites and web apps for individuals and small teams — from personal and business sites to booking and management portals — and work with you from the first idea to launch.",
    benefits: [
      "Responsive design that fits your brand",
      "Clean, maintainable code and clear communication",
      "Contact forms, booking, or management portals when you need them",
    ],
    ctaText: "Discuss Your Project",
    ctaTarget: "contact",
    recommendedProjects: [
      { title: "Financial Advisor Website", id: "tobbie-llenado-financial-advisor" },
      { title: "SSC STI College Davao", id: "ssc-sti-college-davao" },
      { title: "VCCC Management System", id: "vccc-management-system" },
    ],
  },
  business: {
    id: "business",
    label: "For Businesses",
    badge: "Systems & Workflows",
    icon: Building2,
    headline: "Still tracking records by hand?",
    description:
      "I build management systems that replace paper logbooks and spreadsheets — keeping records, tracking, and reports in one place so your team spends less time on paperwork.",
    benefits: [
      "Digital records with an audit trail",
      "QR code scanning, attendance, and membership or borrowing tracking",
      "Dashboards and reports you can export to Excel",
    ],
    ctaText: "Talk About Your Workflow",
    ctaTarget: "contact",
    recommendedProjects: [
      { title: "SUTURA", id: "sutura" },
      { title: "Gym Subscription Membership System", id: "gym-subscription-membership-system" },
      { title: "LibraTrack", id: "libratrack" },
    ],
  },
  recruiter: {
    id: "recruiter",
    label: "For Recruiters",
    badge: "Full-Stack Developer",
    icon: Code2,
    headline: "Looking for a full-stack developer or IT associate?",
    description:
      "I'm a 4th-year BSIT student in Davao City with hands-on experience in Next.js, TypeScript, Laravel, MySQL, C#, and Java, building projects end to end — from database design to deployment.",
    benefits: [
      `${projects.length} projects built, including a thesis-level SaaS platform`,
      "Comfortable with OOP, MVC, REST APIs, and multi-tenant architecture",
      "Open to internships and entry-level roles — remote, hybrid, or in Davao City",
    ],
    ctaText: "See My Resume",
    ctaTarget: "about",
    recommendedProjects: [
      { title: "SUTURA", id: "sutura" },
      { title: "SecureLend", id: "securelend" },
      { title: "SSC STI College Davao", id: "ssc-sti-college-davao" },
    ],
  },
};

export function PersonaSwitcher() {
  const [activePersona, setActivePersona] = useState<PersonaKey>("client");
  const current = personas[activePersona];

  const handleCtaClick = (targetId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { duration: 1.5 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="solutions" className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 border-y border-line">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="eyebrow mb-3">Work With Me</p>
          <h2 className="display text-4xl text-cream sm:text-6xl lg:text-7xl">
            How Can I Help?
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-cream-dim leading-relaxed">
          Choose what describes you to see how I can help and which projects to look at first.
        </p>
      </div>

      {/* Clean Tab Bar */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-4 mb-12">
        {(Object.keys(personas) as PersonaKey[]).map((key) => {
          const p = personas[key];
          const Icon = p.icon;
          const isActive = activePersona === key;

          return (
            <button
              key={key}
              onClick={() => setActivePersona(key)}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                isActive
                  ? "border-b-2 border-emerald-glow text-emerald-glow font-bold"
                  : "text-cream-dim hover:text-cream"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Persona Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left: Overview & Key Benefits */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-emerald-glow font-bold uppercase tracking-widest">
                {current.badge}
              </span>
            </div>

            <h3 className="display text-3xl text-cream sm:text-5xl leading-tight">
              {current.headline}
            </h3>

            <p className="text-base text-cream-dim leading-relaxed sm:text-lg font-light">
              {current.description}
            </p>

            <div className="space-y-4 pt-4 border-t border-line">
              {current.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="font-mono text-xs text-emerald-glow font-bold pt-0.5">
                    0{i + 1}
                  </span>
                  <span className="text-sm text-cream/90 leading-relaxed">{b}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <a
                href={`#${current.ctaTarget}`}
                onClick={handleCtaClick(current.ctaTarget)}
                className="inline-flex items-center gap-2 border-b border-emerald-glow pb-1 font-mono text-xs uppercase tracking-widest text-emerald-glow font-bold transition-all hover:gap-3"
              >
                <span>{current.ctaText}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Recommended Showcase List */}
          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-line lg:pl-12">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-glow font-bold">
              Projects to Look At
            </p>

            <div className="divide-y divide-line border-y border-line">
              {current.recommendedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.id}`}
                  className="flex w-full items-center justify-between py-4 text-left group transition-colors hover:text-emerald-glow"
                >
                  <span className="font-sans text-base text-cream font-medium group-hover:text-emerald-glow transition-colors">
                    {proj.title}
                  </span>
                  <span className="font-mono text-xs text-cream-dim group-hover:text-emerald-glow flex items-center gap-1 transition-colors">
                    <span>View</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
              </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
