import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

// Monospace is only used for small numbers/labels, so it isn't preloaded.
const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

// New light theme: Plus Jakarta Sans for headings, Inter for everything else.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joshua Arabejo — Full-Stack Developer & UI/UX Designer",
  description:
    "Hi, I'm Joshua — a BSIT student from Davao City who builds friendly websites and management systems that help small teams ditch the paperwork.",
  keywords: [
    "Joshua Arabejo",
    "Full-Stack Developer",
    "Web Developer",
    "UI/UX Designer",
    "Davao City",
    "Laravel",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Joshua Arabejo — Full-Stack Developer & UI/UX Designer",
    description:
      "Friendly websites and management systems, built with care in Davao City.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F8FAF8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jetbrains.variable} ${jakarta.variable} ${inter.variable}`}
      // data-theme is set by the inline script below before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Applies light (default) or the visitor's saved dark choice before the first paint, so there's no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* suppressHydrationWarning: browser extensions inject attributes (e.g. location="localhost") onto <body> before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
