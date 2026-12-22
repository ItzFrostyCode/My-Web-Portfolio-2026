/**
 * Copy for the About page. Built from the original About + Skills + Stats
 * sections, merged so nothing is said twice.
 */

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

export const aboutIntro = {
  name: "Joshua Wayman A. Arabejo",
  short: "Joshua Wayman A. Arabejo",
  role: "Full-Stack Developer & UI/UX Designer",
  lead: "I'm Joshua — an aspiring full-stack developer and UI/UX designer from Davao City, Philippines. I love writing clean, efficient code and making interfaces that just feel easy to use.",
  photo: "/media/closer-still.jpg",
  setup: "/media/Setup.jpg",
};

export const story = {
  main: "I'm a 4th-year BSIT student at STI College Davao, and I build projects end to end — from planning the database to putting the site live. Our capstone thesis, SUTURA — a web platform for tailoring shops in Davao — is finished, and we passed!",
  sub: "I enjoy taking a rough idea or a UI design and turning it into a responsive, friendly web app. I'm always happy to collaborate on client projects or join a team where I can keep learning.",
  goal: "Grow into a full-stack developer who ships things people actually use — learning from every project and every bit of feedback.",
  approach: "Keep it simple for the person using it and tidy for the next developer: clean code, clear layouts, no unnecessary clutter.",
};

export const quickFacts = [
  { label: "Based in", value: "Davao City, PH" },
  { label: "Timezone", value: "UTC+8" },
  { label: "Languages", value: "English, Filipino" },
];

export const stats = [
  { value: "4th", label: "Year IT student" },
  { value: "10+", label: "Projects built" },
  { value: "3+", label: "Years building web apps" },
];

/** "Why work with me" tabs. */
export const strengths = [
  {
    tab: "Quick delivery",
    title: "I move fast without cutting corners",
    body: "I can plan, build, and launch under tight deadlines — and still leave the code clean enough to keep growing.",
  },
  {
    tab: "End to end",
    title: "From database to the screen",
    body: "I connect friendly frontends (Next.js, Vue) to secure backends (Laravel, MySQL, C#), so you don't need three different people.",
  },
  {
    tab: "Clean UI",
    title: "Interfaces that feel easy",
    body: "Responsive, accessible screens with small touches of motion, so people find what they need without thinking twice.",
  },
  {
    tab: "Always learning",
    title: "Open to feedback, always",
    body: "I share work early, listen, and adjust. Every project teaches me something I bring to the next one.",
  },
];

export const toolkit = [
  {
    title: "Frontend",
    items: [
      { name: "JavaScript", icon: devicon("javascript/javascript-original.svg") },
      { name: "TypeScript", icon: devicon("typescript/typescript-original.svg") },
      { name: "React", icon: devicon("react/react-original.svg") },
      { name: "Next.js", icon: devicon("nextjs/nextjs-original.svg") },
      { name: "Vue / Nuxt", icon: devicon("nuxtjs/nuxtjs-original.svg") },
      { name: "HTML", icon: devicon("html5/html5-original.svg") },
      { name: "CSS", icon: devicon("css3/css3-original.svg") },
      { name: "Tailwind", icon: devicon("tailwindcss/tailwindcss-original.svg") },
    ],
  },
  {
    title: "Backend & data",
    items: [
      { name: "Laravel", icon: devicon("laravel/laravel-original.svg") },
      { name: "PHP", icon: devicon("php/php-original.svg") },
      { name: "Java", icon: devicon("java/java-original.svg") },
      { name: "C#", icon: devicon("csharp/csharp-original.svg") },
      { name: "Python", icon: devicon("python/python-original.svg") },
      { name: "Node.js", icon: devicon("nodejs/nodejs-original.svg") },
      { name: "MySQL", icon: devicon("mysql/mysql-original.svg") },
      { name: "PostgreSQL", icon: devicon("postgresql/postgresql-original.svg") },
      { name: "Supabase", icon: devicon("supabase/supabase-original.svg") },
    ],
  },
  {
    title: "Mobile & tools",
    items: [
      { name: "React Native", icon: devicon("react/react-original.svg") },
      { name: "Android (Java)", icon: devicon("android/android-original.svg") },
      { name: "Git", icon: devicon("git/git-original.svg") },
      { name: "Figma", icon: devicon("figma/figma-original.svg") },
    ],
  },
];

export const hobbies = [
  { emoji: "🥁", label: "Drums" },
  { emoji: "🎮", label: "Gaming" },
  { emoji: "🎤", label: "Singing" },
  { emoji: "💪🏼", label: "Workout" },
  { emoji: "☕", label: "Coffee" },
  { emoji: "🎬", label: "Movies" },
];
