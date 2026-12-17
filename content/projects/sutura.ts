import type { Project } from "@/types";

export const sutura: Project = {
  id: "sutura",
  index: "01",
  title: "SUTURA",
  subtitle: "A Web-Based Tailoring Shop Tracker System",
  category: "Ongoing Thesis",
  role: "Lead SaaS Architect & Full-Stack Developer",
  status: "Capstone Approved / SaaS Version In Development",
  description:
    "BSIT capstone at STI College Davao, now being continued as a SaaS product — a multi-tenant platform that helps Davao City tailoring shops get discovered on a map, manage Basic / Pro / Premium subscriptions, record customer measurements, and track every order from placement to pickup, with dashboards for five user roles.",
  problem:
    "Tailoring shops in Davao City are hard to find online, and most still run on paper logbooks and text messages. Measurements get lost, customers keep asking \"is it ready yet?\", deposits and balances are tracked by memory, and owners have no clear view of sales, staff output, or outstanding payments.",
  solution:
    "Built a full-stack, multi-tenant web platform: customers find verified shops through map and garment-based search and follow their order with a tracking code; shop owners run their storefront, services, branches, staff, and payments; and a system admin approves shops, verifies branch locations, and monitors subscriptions. Measurements, quotations, payments, SMS alerts, and audit logs all live in one system.",
  funFact:
    "Enforces a \"No Deposit, No Cut\" rule in code — an order can't enter production until its measurements are recorded and the required 50% / 100% payment is verified, even if someone tries to jump the status straight to a later stage.",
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
    "Semaphore SMS",
    "Cloudflare R2",
    "Google OAuth",
    "Recharts",
  ],
  image: "/media/projects/sutura-cover.jpg",
  demoImage: "/media/projects/sutura.jpg",
  screenshots: [
    "/media/projects/sutura.jpg"
  ],
  contributions: [
    "Designed the multi-tenant Laravel 12 REST API (78 controllers, 60+ models) with Sanctum authentication and role-based access for System Admin, Shop Owner, Branch Manager, Tailor Staff, and Customer.",
    "Built the shop onboarding flow: multi-step application with ID, selfie (face-match check), permits, and GCash proof of payment, then admin review — approve, request changes, or reject — which issues the shop login automatically.",
    "Implemented Basic / Pro / Premium subscription plans with monthly or yearly billing, free trials, and plan limits that lock extra branches, staff, services, and designs until the owner upgrades.",
    "Developed map-based shop discovery on Leaflet with garment, area, and specialization filters, admin-verified branch pins, shop profiles, and route directions for Davao City.",
    "Engineered the order lifecycle — appointments, walk-in and online orders, versioned quotations, group/roster orders, repair-only pipeline, and a customer-facing tracking code — with the \"No Deposit, No Cut\" production gate.",
    "Created versioned digital measurement profiles per customer and service, replacing paper logbooks and keeping every edit auditable.",
    "Built the GCash proof-of-payment workflow (upload, lock, approve or reject), downpayment and balance ledgers, downloadable receipts, and an audit log of sensitive actions.",
    "Wired up an SMS outbox with approval, per-shop daily caps, and a test-number allowlist, plus email notifications, so customers are alerted as their garment moves through production.",
    "Delivered analytics dashboards for admins and shop owners — subscription activity, monthly sales, outstanding balances, and staff productivity — with Excel export, and Cloudflare R2 for shop and garment images.",
  ],
  metrics: [
    { value: "5 Roles", label: "RBAC ARCHITECTURE", subtext: "Admin, Owner, Branch Manager, Staff & Customer" },
    { value: "3 Tiers", label: "SUBSCRIPTION PLANS", subtext: "Basic, Pro & Premium with enforced plan limits" },
    { value: "60+", label: "DATA MODELS", subtext: "Orders, payments, measurements, SMS & audit logs" }
  ]
};
