import type { Project } from "@/types";

export const tobbieLlenadoFinancialAdvisor: Project = {
  id: "tobbie-llenado-financial-advisor",
  index: "03",
  title: "Financial Advisor",
  subtitle: "Personal Brand & Inquiry Website for a Manulife Advisor",
  tagline: "Plan for the people who count on you.",
  category: "Client Project",
  role: "Full-Stack Developer & Designer",
  status: "Completed / Pending Launch",
  description:
    "A single-page personal website for Tobbie Orozco Llenado, a Manulife Philippines financial advisor — introducing who he is, the six protection and savings solutions he offers, 12 real client testimonials, and a secure inquiry form that emails him directly.",
  problem:
    "Tobbie, a financial advisor, commissioned a personal website to present himself and his services online. The brief was a professional, trustworthy page that explains his solutions in plain language, shows feedback from his real clients, and gives visitors an easy way to reach him. Since financial advice has compliance expectations, the content also had to stay honest and carry the proper disclaimers.",
  solution:
    "Designed an editorial, light-mode site in the brand's forest-green and gold palette: a hero with a cut-out portrait and a live rating built from the testimonials, plain-language solution cards, a \"Why plan\" section, and a testimonials carousel. Added a hardened inquiry form that emails him through Resend, plus SEO, a privacy notice, and the required Manulife / Insurance Commission disclaimer.",
  funFact:
    "The 5.0 rating in the hero isn't hard-coded — it's calculated from the 12 testimonials on the page, so it can never drift from what visitors can actually read.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Server Actions",
    "Resend",
    "Vercel",
  ],
  image: "/media/projects/tobbie-llenado-financial-advisor.jpg",
  demoImage: "/media/projects/tobbie-llenado-financial-advisor.jpg",
  screenshots: [
    "/media/projects/tobbie-llenado-financial-advisor.jpg"
  ],
  contributions: [
    "Designed and built the full single-page site — hero, About, Why-plan, six service solutions, testimonials, contact, and footer — responsive from phone to desktop.",
    "Built an inquiry form on Next.js Server Actions with validation, rate limiting, and email delivery through Resend, so messages reach the advisor without exposing his inbox.",
    "Wrote the client-approved copy structure for six solutions: Life Protection, Health Protection, Savings & Investment, Education Planning, Retirement Planning, and Wealth Accumulation.",
    "Created a testimonials carousel with 12 real client reviews and photos, sizing each card to its quote and computing the overall rating from the data.",
    "Added SEO foundations — metadata, Open Graph preview, sitemap, robots, canonical URLs, and JSON-LD — plus security headers and a privacy notice with a data-retention policy.",
    "Applied the compliance requirements: Manulife and Insurance Commission footer disclaimer, honest pricing footnotes, and accessibility fixes (keyboard focus, reduced motion, contrast).",
  ],
  metrics: [
    { value: "12", label: "CLIENT TESTIMONIALS", subtext: "Real reviews with photos, 5.0 average rating" },
    { value: "6", label: "SOLUTIONS", subtext: "Protection, savings, education & retirement" },
    { value: "1", label: "SECURE INQUIRY FORM", subtext: "Validated, rate-limited, emailed via Resend" }
  ]
};
