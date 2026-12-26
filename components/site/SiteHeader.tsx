"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { servicePages } from "@/content/service-pages";
import { scrollToSection } from "@/lib/scroll";
import { lenisInstance } from "@/components/providers/SmoothScroll";
import { ThemeToggle } from "./ThemeToggle";
import { JwaLogo } from "./JwaLogo";

/** Each item is its own page; the highlight follows the page you're on. Services opens a dropdown. */
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/contact" },
] as const;

type NavItem = (typeof NAV)[number];

const pillClass = (on: boolean) =>
  `relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 xl:px-4 ${
    on ? "text-white" : "text-muted hover:bg-leaf-soft hover:text-leaf-deep"
  }`;

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 -z-10 rounded-full bg-leaf shadow-[0_6px_16px_-6px_rgba(22,163,74,0.6)]"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

/** Illustration card used in the Services dropdown (and mobile menu). */
function ServiceCard({ s, here }: { s: (typeof servicePages)[number]; here: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-leaf hover:shadow-[0_18px_40px_-24px_rgba(17,21,20,0.45)] ${
        here ? "border-leaf ring-2 ring-leaf/20" : "border-outline"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-outline bg-white dark:brightness-[0.86]">
        <Image
          src={s.heroImage}
          alt=""
          fill
          sizes="(min-width: 768px) 250px, 90vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-2 p-4">
        <span>
          <span className="block text-[15px] font-semibold text-graphite">{s.title}</span>
          <span className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-muted">{s.short}</span>
        </span>
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-leaf-deep" />
      </div>
    </Link>
  );
}

/** Mobile menu row: illustration on the left, title + short line on the right. */
function ServiceRow({ s, here }: { s: (typeof servicePages)[number]; here: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className={`group flex items-center gap-3.5 rounded-2xl p-2 pr-3 transition-colors ${
        here ? "bg-leaf-soft" : "hover:bg-surface-low active:bg-leaf-soft"
      }`}
    >
      <span className={`relative h-[60px] w-[80px] shrink-0 overflow-hidden rounded-xl border bg-white dark:brightness-[0.86] ${here ? "border-leaf" : "border-outline"}`}>
        <Image src={s.heroImage} alt="" fill sizes="80px" className="object-contain" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-[15px] font-semibold ${here ? "text-leaf-deep" : "text-graphite"}`}>{s.title}</span>
        <span className="line-clamp-2 text-[12.5px] leading-snug text-muted">{s.short}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-faint group-hover:text-leaf-deep" />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false); // desktop Services dropdown
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The link you just clicked, highlighted right away while its page loads
  // (otherwise a slow load feels like the click did nothing).
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  // Close menus whenever the page changes (reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(false);
    setOpen(false);
    setPendingHref(null);
  }

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const current = pendingHref ?? pathname;
  const isActive = (n: NavItem) => (n.href === "/" ? current === "/" : current.startsWith(n.href));
  const onNav = (n: NavItem) => () => {
    setOpen(false);
    setMenu(false);
    // Clicking the page you're already on just glides back to the top.
    if (pathname === n.href) scrollToSection("top");
    else setPendingHref(n.href);
  };

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const closeMenuSoon = () => {
    closeTimer.current = setTimeout(() => setMenu(false), 140);
  };

  // Mobile menu open → freeze the page behind it (native scroll + Lenis).
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    lenisInstance?.stop();
    return () => {
      html.style.overflow = prev;
      lenisInstance?.start();
    };
  }, [open]);

  return (
    <>
    {/* Blurred backdrop behind the mobile menu; tap it to close */}
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 bg-paper/50 backdrop-blur-md lg:hidden"
        />
      )}
    </AnimatePresence>
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menu ? "border-outline bg-paper/85 backdrop-blur-xl" : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6 lg:px-10">
        <Link href="/" onClick={onNav(NAV[0])} aria-label="Joshua Wayman Arabejo — home" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/media/avatar.jpg"
            alt=""
            width={64}
            height={64}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-outline"
            priority
          />
          <JwaLogo className="h-7 w-auto text-graphite" title="JWA — Joshua Wayman A. Arabejo" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV.map((n) => {
            const on = isActive(n);
            if ("dropdown" in n) {
              return (
                <div key={n.label} onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                  <button
                    type="button"
                    aria-expanded={menu}
                    aria-haspopup="true"
                    onClick={() => setMenu((v) => !v)}
                    className={pillClass(on)}
                  >
                    {on && <ActivePill />}
                    {n.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${menu ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {menu && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        // Positioned against the whole header so 4 cards fit on desktop and tablet.
                        className="absolute left-1/2 top-full z-50 w-[min(1040px,calc(100vw-32px))] -translate-x-1/2 pt-2"
                      >
                        <ul className="grid grid-cols-4 gap-3 rounded-[28px] border border-outline bg-surface p-3 shadow-[0_30px_70px_-30px_rgba(17,21,20,0.4)]">
                          {servicePages.map((s, i) => {
                            const here = pathname === `/services/${s.slug}`;
                            return (
                              <motion.li
                                key={s.slug}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: i * 0.04, ease: "easeOut" }}
                              >
                                <ServiceCard s={s} here={here} />
                              </motion.li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <Link
                key={n.label}
                href={n.href}
                onClick={onNav(n)}
                aria-current={on ? "page" : undefined}
                className={pillClass(on)}
              >
                {on && <ActivePill />}
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            onClick={onNav(NAV[NAV.length - 1])}
            className="hidden items-center gap-1.5 rounded-full bg-graphite px-5 py-2.5 text-[14px] font-medium text-paper transition hover:bg-leaf active:scale-95 sm:inline-flex"
          >
            Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline bg-surface lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            data-lenis-prevent
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-outline bg-paper px-6 pb-6 pt-3 lg:hidden"
          >
            {NAV.map((n) => {
              const on = isActive(n);
              const rowClass = `my-1 flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-medium transition-colors ${
                on ? "bg-leaf text-white" : "text-graphite hover:bg-leaf-soft"
              }`;
              if ("dropdown" in n) {
                return (
                  <div key={n.label}>
                    <button type="button" aria-expanded={mobileServices} onClick={() => setMobileServices((v) => !v)} className={rowClass}>
                      {n.label}
                      <ChevronDown className={`h-4 w-4 transition-transform ${mobileServices ? "rotate-180" : ""} ${on ? "text-white" : "text-faint"}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileServices && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pb-1 pl-2 pt-1"
                        >
                          {servicePages.map((s) => (
                            <li key={s.slug} className="mb-1.5">
                              <ServiceRow s={s} here={pathname === `/services/${s.slug}`} />
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link key={n.label} href={n.href} onClick={onNav(n)} className={rowClass}>
                  {n.label}
                  <ArrowUpRight className={`h-4 w-4 ${on ? "text-white" : "text-faint"}`} />
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={onNav(NAV[NAV.length - 1])}
              className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-graphite px-5 py-3.5 text-[15px] font-medium text-paper"
            >
              Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}
