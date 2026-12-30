import type { Project } from "@/types";

// Verified against the local mercedes-amg-gt-showcase project (README.md, src/app/, src/content/, src/sections/).

export const mercedesAmgGtShowcase: Project = {
  id: "mercedes-amg-gt-showcase",
  index: "03",
  title: "Mercedes-AMG GT Coupé",
  subtitle: "Independent Cinematic Automotive Showcase",
  tagline: "The art of performance.",
  category: "Own Project",
  role: "Design & Front-End Developer",
  status: "Completed Concept / Live",
  description:
    "An independent single-page automotive showcase concept for the Mercedes-AMG GT Coupé — built as a continuous 15-section story with a tri-stage wind-tunnel hero, an interactive side-profile lineup where each variant drives on and off stage, an APXGP Edition spec dossier, a lazy-loaded V8 exhaust player with a live frequency visualizer, and a full-screen gallery lightbox.",
  problem:
    "Most product concept pages rely on static image grids or heavy auto-loading media that hurt performance on phones and fail accessibility checks. The goal was to build a luxury automotive showcase that feels cinematic and interactive while staying fast, responsive across portrait and landscape screens, keyboard-operable, and respectful of reduced-motion preferences.",
  solution:
    "Engineered a Next.js 16 + Framer Motion single-page showcase structured into 12 menu chapters (15 tracked sections). Served pixel-locked landscape and portrait studio renders through <picture> with Next.js getImageProps() so devices download only the orientation they need, paired with GPU-composited motion, a canvas atmosphere paused off-screen, on-demand audio loading, native <dialog> legal modals, and an explicit Pause/Play motion toggle.",
  funFact:
    "In the model lineup carousel, the wheels actually spin based on travel distance (360° × d / 2πr) — one image-width of travel rotates them roughly 1,451° so the tyres never slip across the studio floor.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Framer Motion",
    "HTML5 Canvas",
    "Web Audio API",
  ],
  image: "/media/projects/mercedes-amg-gt-showcase.jpg",
  demoImage: "/media/projects/mercedes-amg-gt-showcase.jpg",
  screenshots: ["/media/projects/mercedes-amg-gt-showcase.jpg"],
  website: "https://mercedes-amg-gt-showcase.vercel.app/",
  contributions: [
    "Designed and built the Tri-Stage Monolith Showroom Hero with 01 Aero, 02 Studio, and 03 Stealth modes, laser-wipe transitions, a pointer/touch Aero X-Ray lens, ambient laminar-flow canvas particles, and a Pause/Play control.",
    "Served pixel-locked 1920×1080 landscape and 1080×1920 portrait renders via Next.js getImageProps() inside <picture> so phones never download widescreen hero frames.",
    "Created the interactive GT Coupé lineup stage for 4 variants (GT 63 S E PERFORMANCE, GT 63 4MATIC+, GT 55 4MATIC+, and GT 43) with synced wheel rotation, launch/brake pitch, drag/swipe gestures, and spec comparison.",
    "Built the interactive APXGP Edition dossier featuring 6 keyboard-navigable specification tabs mapped to focal crops of the matte black and race-gold edition, plus 3 aligned quick-jump thumbnails.",
    "Implemented the AMG V8 Sound Experience with lazy-loaded exhaust audio (~78 KB m4a, fetched only on click) driving a 72-bar live Web Audio frequency analyser visualizer.",
    "Built a 12-photo editorial masonry gallery with a keyboard-operable lightbox, a minimal 3-column header with a full-screen section index overlay, and 6 native <dialog> legal notice modals.",
    "Added full prefers-reduced-motion support, dynamic viewport sizing (100dvh with 100svh fallback), a CSS-only loader capped at 3.2 s, and a FitText scaler to keep display headlines crisp without wrapping.",
  ],
  metrics: [
    { value: "15", label: "PAGE SECTIONS", subtext: "12 navigation chapters on one continuous page" },
    { value: "4", label: "GT VARIANTS", subtext: "GT 63 S E, GT 63, GT 55 & GT 43 with live wheel sync" },
    { value: "3", label: "HERO MODES", subtext: "01 Aero, 02 Studio & 03 Stealth pixel-locked stages" },
  ],
};
