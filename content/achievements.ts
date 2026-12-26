/**
 * Achievements page content (newest first).
 * Add a certificate photo by dropping it in /public/media/achievements and setting `image`,
 * then run `node scripts/generate-image-meta.mjs`.
 */
export interface Achievement {
  id: string;
  rank: "Champion" | "1st Runner Up" | "2nd Runner Up";
  title: string;
  /** Short name for small cards (Home preview). Says which event, so two UI/UX wins don't look the same. */
  short: string;
  event: string;
  organizer: string;
  date: string;
  venue?: string;
  team?: string;
  theme?: string;
  body: string;
  tags: string[];
  image?: string;
}

export const achievements: Achievement[] = [
  {
    id: "uiux-champion-college-fair",
    rank: "Champion",
    title: "UI/UX Competition",
    short: "College Fair UI/UX Competition",
    event: "Academic Event · College Fair, S.Y. 2026–2027",
    organizer: "STI College Davao",
    date: "2026",
    body: "Took Champion again in the UI/UX competition at the College Fair — designing clean, user-centered screens under time pressure, the same thing I love doing for real projects.",
    tags: ["UI/UX design", "Figma"],
    image: "/media/achievements/uiux-champion-college-fair-2026.jpg",
  },
  {
    id: "codefest-2nd-runner-up",
    rank: "2nd Runner Up",
    title: "Codefest — Tagisan ng Talino 2024–25",
    short: "Codefest: Tagisan ng Talino",
    event: "Local Level Competition · Certificate of Academic Excellence",
    organizer: "STI College Davao",
    date: "March 6, 2025",
    team: "404 Not Found",
    body: "Placed 2nd Runner Up with my team, 404 Not Found, building an Android app in Android Studio — a test of , clean code, and working fast together.",
    tags: ["Android Studio"],
    image: "/media/achievements/codefest-2nd-runner-up-2025.jpg",
  },
  {
    id: "uiux-champion-college-week",
    rank: "Champion",
    title: "UI/UX Design",
    short: "College Week UI/UX Design",
    event: "College Week",
    organizer: "STI College Davao",
    date: "December 11, 2024",
    venue: "Green Heights, Buhangin, Davao City",
    theme: "Rising Above Challenges: Shaping a Brighter Future Across Fields of Expertise.",
    body: "My first UI/UX win — Champion in the College Week design competition, recognized for creativity and for intuitive, user-centered interfaces.",
    tags: ["UI/UX design", "Figma"],
    image: "/media/achievements/uiux-champion-college-week-2024.jpg",
  },
];
