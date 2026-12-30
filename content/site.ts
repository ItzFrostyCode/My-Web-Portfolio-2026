/**
 * Copy for the light homepage. Kept here so wording can be edited
 * without touching layout code.
 */

export const contact = {
  email: "itzjoshuawayman@gmail.com",
  messenger: "https://m.me/joshua.a.arabejo",
  resume: "/resume.pdf",
};

/**
 * Project cards: card tint, short tag, and which of the 4 services each project shows off
 * (these power the Portfolio filters — edit freely).
 */
type ServiceSlug = "web-development" | "software-development" | "ui-ux-prototype" | "brand-identity";
export const workMeta: Record<
  string,
  { kind: "web" | "desktop"; client?: boolean; tint: string; tag: string; services: ServiceSlug[] }
> = {
  sutura: { kind: "web", tint: "bg-tint-mint", tag: "Capstone thesis · Web app", services: ["web-development", "ui-ux-prototype"] },
  "laundry-hub": { kind: "web", tint: "bg-tint-sky", tag: "Laundry shop platform · Live", services: ["web-development", "ui-ux-prototype"] },
  "mercedes-amg-gt-showcase": { kind: "web", tint: "bg-tint-sand", tag: "Automotive showcase · Live", services: ["web-development", "ui-ux-prototype"] },
  "ssc-sti-college-davao": { kind: "web", client: true, tint: "bg-tint-sky", tag: "Student council portal · Live", services: ["web-development"] },
  "tobbie-llenado-financial-advisor": { kind: "web", client: true, tint: "bg-tint-peach", tag: "Advisor website · Client", services: ["web-development", "ui-ux-prototype", "brand-identity"] },
  "gym-subscription-membership-system": { kind: "desktop", tint: "bg-tint-sage", tag: "Gym memberships · Desktop app", services: ["software-development"] },
  libratrack: { kind: "desktop", tint: "bg-tint-sand", tag: "Library borrowing · Desktop app", services: ["software-development"] },
  "vccc-management-system": { kind: "web", client: true, tint: "bg-tint-lime", tag: "Church ministry system · Client", services: ["web-development"] },
  "school-library-management-system": { kind: "desktop", tint: "bg-tint-sky", tag: "School library · Desktop app", services: ["software-development"] },
  securelend: { kind: "desktop", tint: "bg-tint-mint", tag: "Lending & accounting · Desktop app", services: ["software-development"] },
  "basic-libratrack": { kind: "desktop", tint: "bg-tint-sage", tag: "Library database · Desktop app", services: ["software-development"] },
};

/** "01 · Overview" service cards. */
export const overview = {
  heading: "Focused on clarity and usability.",
  intro:
    "Whether it's a small business website, a school system, or a team project, I keep things simple, friendly, and easy to use on any screen.",
};

export const services = [
  {
    title: "Web Development",
    slug: "web-development",
    body: "Responsive websites and landing pages for small businesses, school orgs, and personal brands.",
    image: "/media/illustrations/web-dev.jpg",
  },
  {
    title: "Software Development",
    slug: "software-development",
    body: "Management systems, dashboards, and desktop apps that replace logbooks and spreadsheets.",
    image: "/media/illustrations/software-dev.jpg",
  },
  {
    title: "UI/UX Prototype",
    slug: "ui-ux-prototype",
    body: "Clickable flows and wireframes we test together, before any code is written.",
    image: "/media/illustrations/prototype-flow.jpg",
  },
  {
    title: "Brand & Visual Identity",
    slug: "brand-identity",
    body: "Consistent colors, type, and simple style guides so everything feels like one brand.",
    image: "/media/illustrations/brand-identity.jpg",
  },
];

/**
 * How I work — five steps. Each step lists the skills and AI agents
 * Joshua actually leans on at that stage.
 */
export const steps = [
  {
    title: "Understand",
    status: "In chat",
    body: "We start with a relaxed chat — Messenger, email, or a quick call, whatever's easiest for you. Tell me what's slowing you down, who'll use it, and when you need it. No tech words needed; translating is my job.",
    helpers: [
      { name: "Brainstorming skill", note: "turns a messy idea into clear goals" },
      { name: "Research agent", note: "checks how others solved the same problem" },
    ],
  },
  {
    title: "Plan",
    status: "Planning",
    body: "I turn our chat into a simple plan: the pages, the features, and how your data fits together. My planning and architecture agents help me poke holes in it early — then we agree on it together before any code gets written.",
    helpers: [
      { name: "Plan agent", note: "breaks the work into small, clear steps" },
      { name: "Architecture skill", note: "sanity-checks the database and structure" },
    ],
  },
  {
    title: "Design",
    status: "Designing",
    body: "I lay out the screens so they're clean, readable, and easy to use on a phone. My UI/UX skills keep spacing, colors, and type consistent — and you see it early, so we can change anything that feels off.",
    helpers: [
      { name: "UI/UX Pro Max skill", note: "layouts, color, and type that feel right" },
      { name: "Accessibility review", note: "makes sure everyone can use it" },
    ],
  },
  {
    title: "Prototype",
    status: "Building",
    body: "You get a working version you can actually click through. While I build, my code-review and testing agents check each piece, so small bugs get caught before they turn into big ones.",
    helpers: [
      { name: "Full-stack skill", note: "Next.js, Laravel, and clean APIs" },
      { name: "Code reviewer agent", note: "a second pair of eyes on every change" },
      { name: "Web app testing", note: "clicks through flows like a real user" },
    ],
  },
  {
    title: "Build & Share",
    status: "Shipping",
    body: "Before launch I run security and quality checks, then deploy it and walk you through everything. And I don't disappear after — if something needs a tweak, just message me.",
    helpers: [
      { name: "Security review", note: "scans for weak spots before go-live" },
      { name: "SEO optimizer", note: "helps people actually find your site" },
      { name: "Deploy on Vercel", note: "live, fast, and easy to update" },
    ],
  },
];

export const collaborate = [
  {
    eyebrow: "Projects & freelance",
    big: "Flexible",
    unit: "/ scope",
    body: "Got a website or system in mind? Let's shape it around your budget and timeline — small or big.",
    listTitle: "What's included",
    items: [
      "Responsive design for phone & desktop",
      "An admin dashboard if you need one",
      "Help with deployment & domain setup",
      "A friendly walkthrough after launch",
    ],
    footnote: "Student-friendly rates & flexible timeline.",
    cta: "Ask about a project",
    href: contact.messenger,
    tone: "green" as const,
    shape: "torus" as const,
  },
  {
    eyebrow: "Internship / Junior role",
    big: "Open",
    unit: "/ to teams",
    body: "Looking for a junior developer who learns fast and actually ships? I'd love to help your team and learn from it.",
    listTitle: "What I can help with",
    items: [
      "Full-stack features with Next.js & Laravel",
      "UI cleanup & reusable components",
      "Database design & bug fixing",
      "Docs, testing & QA support",
    ],
    footnote: "Remote, hybrid, or on-site in Davao City.",
    cta: "See my resume",
    href: contact.resume,
    tone: "blue" as const,
    shape: "sphere" as const,
  },
];

export const faqs = [
  {
    q: "Are you open for freelance work or a full-time role?",
    a: "Yes! I'm a 4th-year BSIT student graduating soon, and I'm open to junior developer roles, internships, and freelance projects — remote or here in Davao City.",
  },
  {
    q: "How long does a project usually take?",
    a: "A simple website usually takes about 7–12 days. A full management system — with logins, records you can add, edit, and delete, and reports, like VCCC or SUTURA — takes around 2–3 months, with check-ins along the way so nothing surprises you.",
  },
  {
    q: "Do you use AI when you build?",
    a: "I do — I've set up my own skills and agents for planning, design, code review, and security checks. They help me move faster and catch mistakes, but I still read every line and make every decision myself.",
  },
  {
    q: "Can you build desktop apps too?",
    a: "Yep. Besides web apps, I build offline desktop systems with C# and Java backed by MySQL — handy when the internet isn't reliable.",
  },
  {
    q: "How do we get started?",
    a: "Just send me a message on Messenger or email with a short note about your idea. I usually reply within a day, and we'll set up a quick chat from there.",
  },
];
