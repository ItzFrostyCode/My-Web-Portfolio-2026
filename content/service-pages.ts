/**
 * One page per service (/services/[slug]), opened from the header's Services dropdown.
 * Prices are left as quotes on purpose — fill in `price` on a package when you're ready.
 */

export type IconName =
  | "Globe" | "Smartphone" | "PenLine" | "Gauge" | "Workflow" | "Database" | "QrCode" | "FileSpreadsheet"
  | "Eye" | "ShieldCheck" | "Rocket" | "Users" | "Layers" | "Palette" | "Type" | "MonitorSmartphone"
  | "Search" | "Server" | "LayoutDashboard" | "KeyRound" | "FileText" | "GraduationCap" | "Route"
  | "Component" | "FileCode" | "Handshake" | "MousePointerClick" | "SwatchBook" | "Brush" | "Code2";

export interface ServicePage {
  slug: string;
  title: string;
  /** One line for the header dropdown. */
  short: string;
  icon: IconName;
  heroIntro: string;
  /** The service illustration (same one as its card) — used in the hero and the header dropdown. */
  heroImage: string;
  why: { lead: string; highlight: string; body: string };
  benefits: { title: string; body: string; icon: IconName }[];
  processIntro: string;
  steps: { title: string; body: string }[];
  inclusions: { label: string; icon: IconName }[];
  packages: {
    name: string;
    badge: string;
    forWho: string;
    /** Leave undefined to show "Custom quote". */
    price?: string;
    timeline?: string;
    items: string[];
    featured?: boolean;
  }[];
  cta: { lead: string; highlight: string };
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Websites & landing pages for businesses, orgs, and brands",
    icon: "Globe",
    heroIntro:
      "Friendly, fast websites for small businesses, school orgs, and personal brands — designed to look great on every phone and easy to keep up to date.",
    heroImage: "/media/illustrations/web-dev.jpg",
    why: {
      lead: "Why a website is",
      highlight: "important to your business?",
      body: "Your website works for you 24/7. It's the first place people check before they message, visit, or buy. A clean, fast site makes you look trustworthy, helps people find you on Google, and answers the same questions for you — so you can focus on your work.",
    },
    benefits: [
      { title: "Sites people really use", body: "The student council portal I built is live and serves 930+ students at STI College Davao.", icon: "Rocket" },
      { title: "You talk to the builder", body: "No middleman — the person you message is the one designing and coding your site.", icon: "Handshake" },
      { title: "Checked on your phone", body: "Before launch, I test every page, form, and link on phone and desktop — not just my laptop.", icon: "Smartphone" },
      { title: "Clear scope from day one", body: "You'll know what's included and how long it takes — a simple site is usually 7–12 days.", icon: "FileText" },
    ],
    processIntro:
      "From your first idea to launch day, I keep things simple and show you progress early — so there are no surprises at the end.",
    steps: [
      { title: "Consult your idea", body: "A relaxed chat about your business, your customers, and what you want the site to do." },
      { title: "Plan the pages", body: "A simple outline of the pages and content, so we agree on the structure before designing." },
      { title: "Design", body: "Clean layouts in your colors, checked on phone and desktop. You review and we adjust." },
      { title: "Build & test", body: "I build the real site and test every page, form, and link on different devices." },
      { title: "Launch & care", body: "Security and speed checks, then it goes live — and I stay around for tweaks." },
    ],
    inclusions: [
      { label: "Mobile-friendly design", icon: "MonitorSmartphone" },
      { label: "Basic SEO setup", icon: "Search" },
      { label: "Domain & deployment help", icon: "Server" },
      { label: "Security check before launch", icon: "ShieldCheck" },
      { label: "Walkthrough after launch", icon: "GraduationCap" },
    ],
    packages: [
      {
        name: "Landing page",
        badge: "Single page",
        forWho: "For an event, a product, or a personal brand.",
        timeline: "About 7–12 days",
        items: ["One scrolling page with your key sections", "Contact form sent to your email", "Messenger & social links", "Works on phone & desktop", "Two rounds of changes"],
      },
      {
        name: "Business website",
        badge: "Most common",
        forWho: "For small businesses and orgs that need a few pages.",
        timeline: "About 2–4 weeks",
        featured: true,
        items: [
          "Up to 5 pages (home, about, services, contact…)",
          "Photo gallery or project showcase",
          "Contact form sent to your email",
          "Google Maps & Messenger links",
          "Two rounds of changes",
        ],
      },
      {
        name: "Website with admin",
        badge: "Bigger build",
        forWho: "When you want to post updates and announcements yourself.",
        timeline: "About 1–2 months",
        items: ["Everything in Business website", "Simple admin page to post updates", "Announcements or events section", "Quick training on how to use it"],
      },
    ],
    cta: { lead: "Ready for your", highlight: "new website?" },
    related: ["sutura", "vccc-management-system", "ssc-sti-college-davao"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Management systems, dashboards & desktop apps",
    icon: "LayoutDashboard",
    heroIntro:
      "Management systems, dashboards, and desktop apps that replace paper logbooks and messy spreadsheets — so your team spends less time on paperwork.",
    heroImage: "/media/illustrations/software-dev.jpg",
    why: {
      lead: "Why a system",
      highlight: "helps your team?",
      body: "Paper records get lost, spreadsheets get messy, and monthly reports take hours. A simple system keeps everything in one place, shows you what's happening at a glance, and turns those reports into a single click.",
    },
    benefits: [
      { title: "Systems I've already built", body: "Gym memberships, library borrowing, and lending with real accounting — working desktop systems, not just mockups.", icon: "Database" },
      { title: "Works offline", body: "Desktop apps in C# and Java with MySQL keep running even when the internet doesn't.", icon: "MonitorSmartphone" },
      { title: "One person, start to finish", body: "I design the database, write the logic, and make the screens — so nothing gets lost in handoffs.", icon: "Code2" },
      { title: "Starts from your paperwork", body: "Your current logbooks and spreadsheets are my starting point, so your team doesn't have to relearn everything.", icon: "Workflow" },
    ],
    processIntro:
      "Systems are bigger builds, so I work in small parts and show you each one as it's done — you're never left wondering.",
    steps: [
      { title: "Understand your workflow", body: "I sit with you (or chat) to see how records, people, and reports move today." },
      { title: "Map the data", body: "We plan what gets stored, who can see what, and which reports you need." },
      { title: "Design the screens", body: "Simple screens your staff can learn fast — reviewed with you before building." },
      { title: "Build in parts", body: "I build and show you a working part every 2–3 weeks, so you can test as we go." },
      { title: "Launch, train & support", body: "We go live, I walk your team through it, and I stay on call for fixes." },
    ],
    inclusions: [
      { label: "Admin dashboard", icon: "LayoutDashboard" },
      { label: "User logins & roles", icon: "KeyRound" },
      { label: "Excel / PDF exports", icon: "FileText" },
      { label: "Team training walkthrough", icon: "GraduationCap" },
      { label: "Security check before launch", icon: "ShieldCheck" },
    ],
    packages: [
      {
        name: "Desktop system",
        badge: "Offline-ready",
        forWho: "For a shop or office where the internet isn't always reliable.",
        items: ["Runs on your own computer", "Add, edit, search & delete records", "Simple printable or PDF reports", "Built with C# or Java + MySQL"],
      },
      {
        name: "Web management system",
        badge: "Most common",
        forWho: "For a team that needs access from any device — like VCCC.",
        timeline: "About 2–3 months",
        featured: true,
        items: [
          "Logins for admin & staff",
          "Add, edit, search & delete records",
          "QR check-ins (attendance, members…)",
          "Dashboard & Excel exports",
          "Team walkthrough after launch",
        ],
      },
      {
        name: "Bigger platform",
        badge: "Built in phases",
        forWho: "For a bigger idea — planned and built step by step, like our thesis, SUTURA.",
        items: ["Different dashboards per role", "Multiple shops or branches", "Maps or SMS updates when needed", "Launched in phases you can test"],
      },
    ],
    cta: { lead: "Ready to ditch", highlight: "the paperwork?" },
    related: ["gym-subscription-membership-system", "securelend", "libratrack"],
  },
  {
    slug: "ui-ux-prototype",
    title: "UI/UX Prototype",
    short: "Clickable flows & wireframes before any code",
    icon: "MousePointerClick",
    heroIntro:
      "Clickable prototypes and wireframes we test together before any code is written — so you can see and feel your app before paying for the full build.",
    heroImage: "/media/illustrations/prototype-flow.jpg",
    why: {
      lead: "Why",
      highlight: "prototype first?",
      body: "Changing a design takes minutes; changing finished code takes days. A prototype lets you click through your app early, catch confusing steps, and show it to your team or partners before the real build starts.",
    },
    benefits: [
      { title: "A designer who also codes", body: "I only design what I know can be built — and I can build it for you after.", icon: "Code2" },
      { title: "Real projects behind it", body: "The same care for clean, simple screens you'll see in SUTURA and the Financial Advisor site.", icon: "Eye" },
      { title: "Changes are included", body: "Two rounds of changes come with the clickable prototype, so you're never stuck with a first draft.", icon: "PenLine" },
      { title: "Easy to review", body: "You get a link you can open on your phone or laptop — nothing to install.", icon: "MousePointerClick" },
    ],
    processIntro: "Short loops of sketch, share, and adjust — you'll see something clickable much sooner than you'd expect.",
    steps: [
      { title: "Understand the users", body: "Who will use it, what do they need to do first, and what usually frustrates them?" },
      { title: "Map the flow", body: "A simple map of every screen and how people move between them." },
      { title: "Wireframes", body: "Quick, plain layouts to agree on structure before adding colors and details." },
      { title: "Clickable prototype", body: "Polished screens linked together so you can tap through the whole journey." },
      { title: "Handoff", body: "Organized files and notes, ready for me or any developer to build from." },
    ],
    inclusions: [
      { label: "User flow map", icon: "Route" },
      { label: "Phone & desktop screens", icon: "MonitorSmartphone" },
      { label: "Clickable prototype", icon: "MousePointerClick" },
      { label: "Reusable components", icon: "Component" },
      { label: "Developer handoff notes", icon: "FileCode" },
    ],
    packages: [
      {
        name: "Quick wireframes",
        badge: "Starter",
        forWho: "To agree on the layout of a few key screens.",
        items: ["Up to 5 key screens", "Simple user flow map", "One round of changes", "Shared Figma link to review"],
      },
      {
        name: "Clickable prototype",
        badge: "Most common",
        forWho: "To see and test your app before building it.",
        featured: true,
        items: ["Main screens in your colors", "Linked, tappable user journey", "Phone & desktop views", "Two rounds of changes"],
      },
      {
        name: "Prototype + build",
        badge: "End to end",
        forWho: "Design it first, then I build the real thing.",
        items: ["Everything in Clickable prototype", "Built as a working website or app", "Same look as the prototype", "Launch & walkthrough"],
      },
    ],
    cta: { lead: "Want to see your", highlight: "idea come to life?" },
    related: ["sutura", "tobbie-llenado-financial-advisor"],
  },
  {
    slug: "brand-identity",
    title: "Brand & Visual Identity",
    short: "Colors, fonts & simple style guides",
    icon: "Palette",
    heroIntro:
      "Consistent colors, fonts, and simple style guides so your website, system, and social posts all feel like one brand.",
    heroImage: "/media/illustrations/brand-identity.jpg",
    why: {
      lead: "Why a consistent look",
      highlight: "matters to your business?",
      body: "People trust what feels familiar. When your colors, fonts, and buttons look the same everywhere — on your site, your posters, your page — your business looks more professional and people remember you.",
    },
    benefits: [
      { title: "Made for screens", body: "I build websites too, so your colors and fonts are picked to work on real pages, not just on paper.", icon: "MonitorSmartphone" },
      { title: "Short and usable", body: "A one-page style guide your team will actually open — not a 40-page manual.", icon: "FileText" },
      { title: "Clear about what's included", body: "I focus on colors, fonts, and UI styles — not logo design — so you know exactly what you get.", icon: "ShieldCheck" },
      { title: "Applied, not just handed over", body: "With Style + website, I put the new look on every page myself so it stays consistent.", icon: "Layers" },
    ],
    processIntro: "We find what makes your brand feel like you, then turn it into simple rules you can actually use.",
    steps: [
      { title: "Get to know you", body: "Your story, your customers, and the feeling you want people to get." },
      { title: "Moodboard", body: "A board of colors, styles, and examples to agree on a direction." },
      { title: "Colors & fonts", body: "A palette and font pairing that fit your brand and read well on screens." },
      { title: "Style guide", body: "Simple rules for buttons, headings, images, and spacing." },
      { title: "Apply & share", body: "I apply it to your site or system and hand over files your team can use." },
    ],
    inclusions: [
      { label: "Color palette", icon: "Palette" },
      { label: "Font pairing", icon: "Type" },
      { label: "Button & component styles", icon: "Component" },
      { label: "Simple style guide", icon: "FileText" },
      { label: "Ready-to-use files", icon: "Brush" },
    ],
    packages: [
      {
        name: "Style starter",
        badge: "Quick refresh",
        forWho: "When you just need your colors and fonts sorted out.",
        items: ["Color palette", "Font pairing", "Quick do's & don'ts", "One round of changes"],
      },
      {
        name: "Mini style guide",
        badge: "Most common",
        forWho: "A simple guide your team can follow for posts and pages.",
        featured: true,
        items: ["Everything in Style starter", "Button & form styles", "One-page style guide (PDF)", "Two rounds of changes"],
      },
      {
        name: "Style + website",
        badge: "Best value",
        forWho: "A cleaner look and a website that uses it from day one.",
        items: ["Everything in Mini style guide", "A website in your new style", "Consistent across every page", "Launch & walkthrough"],
      },
    ],
    cta: { lead: "Ready for a look", highlight: "people remember?" },
    related: ["tobbie-llenado-financial-advisor", "ssc-sti-college-davao"],
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
