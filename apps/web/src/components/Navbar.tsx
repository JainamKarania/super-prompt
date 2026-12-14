"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#how-it-works", label: "How it works", section: "how-it-works" },
  { href: "/#why", label: "Why it matters", section: "why" },
  { href: "/#flexibility", label: "Flexibility", section: "flexibility" },
  { href: "/#faq", label: "FAQ", section: "faq" },
  { href: "/about", label: "About", section: undefined },
];

const SECTION_IDS = links.flatMap((l) => (l.section ? [l.section] : []));

/** On the home page, tracks which section is in the middle of the screen. */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(SECTION_IDS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

/** Top navigation for the public pages (home, about). */
export function Navbar() {
  const pathname = usePathname();
  const activeSection = useActiveSection(pathname === "/");

  // The menu counts as open only on the page it was opened on, so it closes by
  // itself after you navigate.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function isActive(link: (typeof links)[number]): boolean {
    return link.section
      ? pathname === "/" && activeSection === link.section
      : pathname === link.href;
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/85 shadow-sm"
          : "border-transparent bg-background/40",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5 text-sm font-medium"
      >
        <Logo />

        <ul className="ml-4 hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const active = isActive(link);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block rounded-full px-3 py-1.5 transition-colors",
                    active
                      ? "text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/analyze"
            className={cn(
              buttonVariants({ size: "sm" }),
              "group hidden gap-1.5 shadow-md shadow-primary/20 sm:inline-flex",
            )}
          >
            Open app
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenFor(open ? null : pathname)}
            className="rounded-lg p-2 hover:bg-muted lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              onClick={() => setOpenFor(null)}
              className="fixed inset-0 -z-10 bg-background/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.ul
              key="menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-full space-y-1 border-b bg-background/95 px-4 py-3 text-base font-medium shadow-lg lg:hidden"
            >
              {links.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenFor(null)}
                      className={cn(
                        "block rounded-xl px-3 py-2.5 transition-colors",
                        active
                          ? "bg-accent text-accent-foreground"
                          : "hover:bg-muted",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/analyze"
                  onClick={() => setOpenFor(null)}
                  className={cn(buttonVariants({ size: "lg" }), "w-full")}
                >
                  Open app
                </Link>
              </li>
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
