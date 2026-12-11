import type { Metadata } from "next";
import type { ReactNode } from "react";

// Personal data for one browser, so search engines should skip it.
export const metadata: Metadata = {
  title: "History",
  robots: { index: false, follow: false },
};

export default function HistoryLayout({ children }: { children: ReactNode }) {
  return children;
}
