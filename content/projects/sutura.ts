import type { Project } from "@/types";

/**
 * Facts checked against the finished thesis code
 * (Sutura-Tailoring-Tracking-System/_thesis-archive/Bongo — Sutura_Client + Sutura_Server).
 * Screenshots show the newer UI.
 */
export const sutura: Project = {
  id: "sutura",
  index: "01",
  title: "SUTURA",
  subtitle: "A Web-Based Tailoring Shop and Garments Tracker System",
  tagline: "From fitting to finished garment.",
  category: "Capstone Thesis",
  role: "Front-End Developer / UI/UX",
  status: "Completed · Thesis Passed",
  description:
    "Our BSIT capstone thesis at STI College Davao — completed and passed. A web platform that helps Davao City tailoring shops get found on a map, run their shop on Basic, Pro, or Premium plans, keep customer measurements digital, and track every job order from placement to pickup, with dashboards for four user roles.",
  problem:
    "Tailoring shops in Davao City are hard to find online, and most still run on paper logbooks and text messages. Measurements get lost, customers keep asking \"is it ready yet?\", deposits and balances are tracked by memory, and owners have no clear view of sales, staff output, or outstanding payments.",
  solution:
    "We built a web platform with four connected modules: customers search shops by garment type and location on a map, book appointments, and track their orders; shop owners manage their storefront, services, branches, staff, and subscription; tailoring staff record measurements and move jobs through production; and the system admin approves shop applications, verifies branch map locations, and monitors subscriptions and analytics.",
  funFact:
    "The shop's payment rules live in the code, not just on the screen: \"No DP, No Cut\" blocks production until the required downpayment is paid (50% by default, or whatever the shop sets), and \"No Balance, No Claim\" holds pickup until the balance is settled — checked on the server too, not only on the Kanban board.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Zustand",
    "Laravel 12 (PHP)",
    "Laravel Sanctum",
    "MySQL",
    "Leaflet Maps",
    "Recharts",
    "ExcelJS",
    "face-api.js",
    "Semaphore SMS",
    "Google OAuth",
  ],
  image: "/media/projects/sutura-cover.jpg",
  demoImage: "/media/projects/sutura.jpg",
  screenshots: ["/media/projects/sutura.jpg"],
  contributions: [
    "My part: I built the Shop Owner module, then also took on the Customer/Guest and Tailoring Staff modules before the defense, so shop discovery, the map, and order tracking were fully delivered.",
    "A Laravel 12 REST API — 305 API routes, 62 controllers, and 40 data models — with Sanctum logins and role-based access for the System Admin, Shop Owner, Tailoring Staff, and Customer.",
    "Shop onboarding: a multi-step application with a valid ID, a selfie face-match check, business permits, and GCash proof of payment, reviewed by the admin before the shop goes live.",
    "Basic, Pro, and Premium subscriptions with monthly or yearly billing, free trials, and plan limits that lock extra features until the shop upgrades.",
    "Map-based shop discovery on Leaflet: search by garment type, filter by area and specialization, admin-verified branch pins, and directions within Davao City.",
    "Job orders from appointments, walk-ins, roster orders, and repairs, moved through production on a Kanban board — design, pattern making, cutting, sewing, and QC — with an order tracking page for customers.",
    "Digital measurement records per customer — their own, saved, or taken by the shop — replacing the paper logbook.",
    "GCash and cash payments with downpayment and balance tracking, exportable receipts, and an audit log of sensitive actions.",
    "SMS, email, and in-app notifications as garments move through production, plus Recharts analytics with Excel export for admins and shop owners.",
  ],
  metrics: [
    { value: "4 Roles", label: "USER ROLES", subtext: "System Admin, Shop Owner, Tailoring Staff & Customer" },
    { value: "3 Plans", label: "SUBSCRIPTION TIERS", subtext: "Basic, Pro & Premium with plan limits" },
    { value: "305", label: "API ROUTES", subtext: "62 controllers · 40 data models (Laravel 12)" },
  ],
};
