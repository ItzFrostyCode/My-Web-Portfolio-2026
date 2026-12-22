import {
  BookMarked,
  BookOpen,
  Dumbbell,
  Landmark,
  Library,
  Megaphone,
  QrCode,
  Scissors,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Look of each project's motion: the brand colors (taken from its cover image,
 * see content/project-palettes.ts), an icon for the intro, and the window it runs in.
 */
export interface MotionBrand {
  /** Intro background — the project's main brand color. */
  brand: string;
  /** Text/icon color on top of `brand`. */
  onBrand: string;
  /** Highlight used inside the app UI. */
  accent: string;
  icon: LucideIcon;
  /** browser = web app; the rest are the desktop toolkits each project was built with. */
  chrome: "browser" | "avalonia" | "swing" | "winforms";
  /** Text in the address bar or window title. */
  bar: string;
}

export const motionBrands: Record<string, MotionBrand> = {
  sutura: {
    brand: "#4f3f32",
    onBrand: "#faf7f2",
    accent: "#a4784f",
    icon: Scissors,
    chrome: "browser",
    bar: "SUTURA · Production board",
  },
  "ssc-sti-college-davao": {
    brand: "#23211c",
    onBrand: "#f2efe7",
    accent: "#3b82f6",
    icon: Megaphone,
    chrome: "browser",
    bar: "sscsticollegedavao.vercel.app",
  },
  "tobbie-llenado-financial-advisor": {
    brand: "#2f4335",
    onBrand: "#e9e5dd",
    accent: "#2f4335",
    icon: ShieldCheck,
    chrome: "browser",
    bar: "Financial Advisor · Tobbie Llenado",
  },
  "gym-subscription-membership-system": {
    brand: "#0b1428",
    onBrand: "#e8edf5",
    accent: "#2563eb",
    icon: Dumbbell,
    chrome: "avalonia",
    bar: "Gym Membership Portal",
  },
  libratrack: {
    brand: "#212429",
    onBrand: "#ecebf2",
    accent: "#6d5fd3",
    icon: BookOpen,
    chrome: "swing",
    bar: "LibraTrack — Borrowing",
  },
  "vccc-management-system": {
    brand: "#433a81",
    onBrand: "#f9fafc",
    accent: "#433a81",
    icon: QrCode,
    chrome: "browser",
    bar: "VCCC · Delegates & Meals",
  },
  "school-library-management-system": {
    brand: "#2b3445",
    onBrand: "#eef0f4",
    accent: "#d97706",
    icon: Library,
    chrome: "swing",
    bar: "School Library Management System",
  },
  securelend: {
    brand: "#1e1e1f",
    onBrand: "#f1f2f4",
    accent: "#22c55e",
    icon: Landmark,
    chrome: "swing",
    bar: "SecureLend — Payments & Ledger",
  },
  "basic-libratrack": {
    brand: "#0b467e",
    onBrand: "#e8f0f7",
    accent: "#0b467e",
    icon: BookMarked,
    chrome: "winforms",
    bar: "Basic LibraTrack",
  },
};
