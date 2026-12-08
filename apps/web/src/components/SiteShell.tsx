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

/** Public pages get a navbar and footer. App pages get a sidebar. */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (isAppRoute(pathname)) {
    return (
      <div className="flex flex-1 flex-col md:flex-row">
        <AppSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
