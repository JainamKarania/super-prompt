import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "About and privacy",
  description:
    "How super-prompt scores prompts on five areas, how rewrites are made from real prompting techniques, and what data is stored.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
