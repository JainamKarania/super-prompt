"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/AppSidebar";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

const APP_PREFIXES = ["/analyze", "/dashboard", "/history"];

export function isAppRoute(pathname: string): boolean {
  return APP_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Lets keyboard and screen reader users jump past the navigation. */
function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
  );
}

/** Public pages get a navbar and footer. App pages get a sidebar. */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (isAppRoute(pathname)) {
    return (
      <div className="flex flex-1 flex-col md:flex-row">
        <SkipLink />
        <AppSidebar />
        <div id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          {children}
        </div>
      </div>
    );
  }

  return (
    <>
      <SkipLink />
      <Navbar />
      <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </div>
      <SiteFooter />
    </>
  );
}
