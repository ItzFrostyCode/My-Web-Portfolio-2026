import type { Project } from "@/types";

// Checked against the local Laundry Hub project (LAUNDRY_HUB_MASTER.spec.md, src/content/, src/components/).
// Only the landing page is live. The directory, tracking, booking pages and the shop portal are planned
// in later phases of the spec, so they're described as previews here, never as finished pages.

export const laundryHub: Project = {
  id: "laundry-hub",
  index: "02",
  title: "Laundry Hub",
  subtitle: "Laundry Shop Discovery & Tracking Platform for the Davao Region",
  tagline: "Find a shop. Track your laundry.",
  category: "Own Project",
  role: "Design & Front-End Developer",
  status: "Landing Page Live / Platform in Progress",
  description:
    "The landing page for Laundry Hub, a platform I'm building for laundry shops across the Davao Region. In one scroll it shows the whole service: finding a shop, comparing published prices, booking a pickup, tracking laundry with the reference and PIN on your slip, and collecting Suki stamps. Visitors can try each part through working previews that use sample data, including a 3D laundry shop, a POS-style service builder, and the shop-side dashboard.",
  problem:
    "Finding a laundry shop in Davao City often means searching through Facebook pages or map listings with incomplete or outdated information. Customers struggle to compare prices, available services, and operating hours because each shop has different rates and service options.\n\nBooking laundry services, arranging pickup and delivery, and checking order progress often require calls or messages. Meanwhile, shop owners rely on manual processes to manage bookings, laundry orders, customer records, and payments, making daily operations harder to organize and monitor.",
  solution:
    "I planned the platform in one master spec built around five goals: local discovery, shop profiles, services and pricing, Suki rewards, and laundry tracking. Then I designed and built the landing page that presents it. Each section maps to one of those goals, every price shows its unit, missing details read as unavailable instead of being made up, and every preview is labelled as sample data. The customer pages and the shop portal come in later phases.",
  funFact:
    "There are no downloaded 3D model files on the page. The laptop, tablet, and phone in the hero, and the whole laundry shop with its staff member and delivery scooter, are built from Three.js shapes in code. The price board, shop sign, tracking slip, and Suki card are drawn on a canvas from the same price data the rest of the page uses, so a price change shows up inside the 3D shop too.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Three.js",
    "WebGL Shaders",
    "CSS Modules",
    "Service Worker",
    "Vercel",
  ],
  image: "/media/projects/laundry-hub.jpg",
  demoImage: "/media/projects/laundry-hub.jpg",
  screenshots: ["/media/projects/laundry-hub.jpg"],
  website: "https://laundry-hub-tau.vercel.app/",
  contributions: [
    "Planned the whole platform in one master spec: the five core goals, every customer page, the owner, staff, and admin portals, the data and privacy rules, and a phased roadmap.",
    "Built the hero as a scroll-driven Three.js scene where a laptop, tablet, and phone arrive one by one, each showing a real Laundry Hub screen. Phones and tablets get tappable tabs with autoplay instead, and reduced motion or no WebGL shows a still image.",
    "Built the “At the counter” section as a clickable 3D laundry shop: the map poster, price board, shop sign, delivery scooter, tracking slip, and Suki card each open one feature, and the camera moves to it.",
    "Designed the service price cards as laundry claim slips, using typical Davao Region price ranges I researched in December 2026, each shown with its unit: per load, per kg, per piece, or per pair.",
    "Built a POS-style service builder and pickup booking flow: count items across six laundry groups, pick detergent and fabric conditioner, add soaking, stain care, or whitening, and choose “Wash right away” or “Send me the price first” after the shop weighs it, with a live price estimate.",
    "Built a working preview of the shop dashboard with a “View as” switch for five roles (owner, manager, cashier, laundry staff, and Laundry Hub admin), so each role sees only the sections it can open, with a tablet icon rail and a phone layout with bottom navigation. Its Reports panel shows the week at a glance: orders in and out per day, kilos washed, average turnaround, quotes approved, repeat customers, and the busiest pickup window.",
    "Added printing and CSV export to the shop dashboard: cashiers, managers, and owners print a receipt, quotation, or order slip for any order, sized for an 80 mm thermal printer or A4 paper, and the walk-in flow prints the customer's slip with its tracking PIN. The weekly report and the orders list download as CSV files that open in Excel or Google Sheets, and the report also prints as a one-page summary.",
    "Coded eight product screens (directory, hours, price list, final quote, tracking, problem report, Suki enrollment, and Suki card), each with its own desktop, tablet, and phone layout inside a matching device frame. Visitors start on their own kind of device and can switch to the others. Also built a three-tab FAQ and a WebGL water shader in the closing banner with ripples that follow the cursor.",
    "Added an intro splash that preloads the 3D textures, a service worker that caches code and images for faster repeat visits, a skip link, and recovery when the browser drops the 3D scene's graphics context.",
  ],
  metrics: [
    { value: "13", label: "PAGE SECTIONS", subtext: "From finding a shop to listing your own" },
    { value: "5", label: "DASHBOARD ROLES", subtext: "Owner, manager, cashier, staff & Laundry Hub admin" },
    { value: "2", label: "3D SCENES", subtext: "A device trio in the hero and a walk-in shop counter" },
  ],
};
