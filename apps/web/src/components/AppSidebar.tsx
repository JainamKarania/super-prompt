"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  AboutIcon,
  AnalyzeIcon,
  CloseIcon,
  DashboardIcon,
  HistoryIcon,
  HomeIcon,
  MenuIcon,
} from "@/components/icons";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const items = [
  { href: "/analyze", label: "Analyze", Icon: AnalyzeIcon },
  { href: "/dashboard", label: "Dashboard", Icon: DashboardIcon },
  { href: "/history", label: "History", Icon: HistoryIcon },
];

const secondary = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/about", label: "About", Icon: AboutIcon },
];

function NavLinks({ pathname }: { pathname: string }) {
  return (
    <>
      <ul className="space-y-1">
        {items.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <ul className="space-y-1 border-t pt-3">
        {secondary.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Navigation for the app pages: a fixed sidebar on desktop, a top bar with a drawer on phones. */
export function AppSidebar() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <aside className="hidden w-60 shrink-0 border-r bg-card/40 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:gap-4 md:p-4">
        <Logo className="self-start px-1" />
        <nav aria-label="App" className="flex flex-1 flex-col gap-3">
          <NavLinks pathname={pathname} />
        </nav>
        <div className="flex items-center justify-between border-t pt-3">
          <span className="px-2 text-xs text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <Logo />
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="app-menu"
              onClick={() => setOpenFor(open ? null : pathname)}
              className="rounded-lg p-2 hover:bg-muted"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="app-menu"
              aria-label="App menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t"
            >
              <div className="space-y-3 px-4 py-3">
                <NavLinks pathname={pathname} />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
