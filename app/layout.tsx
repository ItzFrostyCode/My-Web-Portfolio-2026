import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/ui/Header";
import "./globals.css";

const anton = localFont({
  src: "./fonts/anton-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const grotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/space-grotesk-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/space-grotesk-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joshua Arabejo — Aspiring Full-Stack Developer",
  description:
    "Aspiring Full-Stack Developer crafting modern, scalable, and user-focused digital experiences. BSIT student passionate about web applications, UI/UX, and clean architecture.",
  keywords: [
    "Joshua Arabejo",
    "Aspiring Full-Stack Developer",
    "Web Developer",
    "Laravel",
    "React",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Joshua Arabejo — Aspiring Full-Stack Developer",
    description:
      "Aspiring Full-Stack Developer crafting modern, scalable, and user-focused digital experiences.",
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
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

import { ScrollToTop } from "@/components/ui/ScrollToTop";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      {/* suppressHydrationWarning: browser extensions inject attributes (e.g. location="localhost") onto <body> before hydration. */}
      <body className="grain bg-ink text-cream" suppressHydrationWarning>
        <Header />
        <SmoothScroll>{children}</SmoothScroll>
        <ScrollToTop />
      </body>
    </html>
  );
}
