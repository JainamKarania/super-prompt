"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark, CloseIcon, MenuIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#why", label: "Why it matters" },
  { href: "/#flexibility", label: "Flexibility" },
  { href: "/about", label: "About" },
];

/** Top navigation for the public pages (home, about). */
export function Navbar() {
  const pathname = usePathname();
  // The menu is "open" only for the page it was opened on, so it closes by
  // itself after you navigate and no effect is needed.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/70 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 text-sm font-medium"
      >
        <Link href="/" className="flex items-center gap-2 text-base font-bold">
          <BrandMark />
          super-prompt
        </Link>

        <ul className="ml-6 hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/analyze"
            className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
          >
            Open app
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenFor(open ? null : pathname)}
            className="rounded-lg p-2 hover:bg-muted md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="space-y-1 border-t px-4 py-3 text-sm font-medium md:hidden"
        >
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="block rounded-lg px-3 py-2 hover:bg-muted"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/analyze"
              className={cn(buttonVariants(), "mt-2 w-full")}
            >
              Open app
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
