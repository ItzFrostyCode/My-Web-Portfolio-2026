import type { Project } from "@/types";

// Checked against github.com/ItzFrostyCode/SSC-STI-COLLEGE-DAVAO (data/*.json, src/, *.html).

export const sscStiCollegeDavao: Project = {
  id: "ssc-sti-college-davao",
  index: "02",
  title: "SSC STI COLLEGE\nDAVAO",
  subtitle: "Supreme Student Council Centralized Web Portal",
  tagline: "One home for every campus update.",
  category: "Platform Project",
  role: "System Developer",
  status: "Production / Live",
  description:
    "Centralized web portal and announcement system for STI College Davao's Supreme Student Council (A.Y. 2025–2026) — featuring Home, Announcements Feed, Interactive Events Calendar, Tigi-Ay Intramurals Leaderboard, and Officers Directory.",
  problem:
    "Campus event updates, council announcements, and intramural standings were scattered across fragmented social media pages, leading to low student engagement and missed academic notices.",
  solution:
    "Engineered an ultra-fast, zero-dependency web portal using HTML5, Vanilla CSS3, modular JavaScript (ES Modules), and a dynamic JSON data pipeline. Integrated real-time client-side search filtering, dark/light theme switching, interactive Tigi-Ay 2025 intramural standings, event countdowns, and Vercel Analytics.",
  funFact:
    "Built to streamline SSC communications for 930+ STI College Davao students — with custom sound effects and confetti celebrations to make campus news a little more fun.",
  stack: ["HTML5", "Vanilla CSS3", "JavaScript (ES6+)", "JSON Data Store", "Vercel"],
  image: "/media/projects/ssc-sti-college-davao-setup.jpg",
  demoImage: "/media/projects/ssc-sti-college-davao-setup.jpg",
  screenshots: [
    "/media/projects/ssc-sti-college-davao-setup.jpg"
  ],
  website: "https://sscsticollegedavao.vercel.app/",
  contributions: [
    "Architected modular Vanilla JS (ES Modules) frontend with dynamic page booting and skeleton loaders for instant transitions.",
    "Engineered a custom CSS design system with a dark/light glass-style UI, responsive layouts, and skeleton screens that keep the page steady while content loads.",
    "Built client-side caching & data loader pipeline (dataLoader.js) with TTL caching for announcements, events, officers, and intramural standings.",
    "Implemented dynamic client-side search engine (search.js) enabling real-time filtering across announcements and campus activities.",
    "Built the Tigi-Ay 2025 intramurals section: overall standings for the three teams (Dragon Vanguard, Pegasus Fury, Phoenix Invictus) and results for 38 events across three days, Dec 9–11, 2025.",
    "Added Content-Security-Policy rules to every page, and Vercel Analytics and Speed Insights on the live site.",
    "Runs on plain JSON data — 104 announcements, 12 events, and 22 officers — so updates mean editing a data file, not the code."
  ],
  metrics: [
    { value: "930+", label: "STUDENTS REACHED", subtext: "STI College Davao Student Body (A.Y. 2025–2026)" },
    { value: "104", label: "ANNOUNCEMENTS", subtext: "Campus updates posted on the portal" },
    { value: "38", label: "INTRAMURAL EVENTS", subtext: "Tigi-Ay 2025 results across 3 days" }
  ]
};
