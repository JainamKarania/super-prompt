import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Analyze a prompt",
  description:
    "Paste your AI prompt to get a score on clarity, context, constraints, format and examples, plus a rewritten version and the techniques behind it.",
  alternates: { canonical: "/analyze" },
};

export default function AnalyzeLayout({ children }: { children: ReactNode }) {
  return children;
}
