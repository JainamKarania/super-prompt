import Link from "next/link";
import { BrandMark } from "@/components/icons";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/analyze", label: "Analyze a prompt" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/history", label: "History" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#why", label: "Why it matters" },
      { href: "/about", label: "Scoring and privacy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="space-y-3 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <BrandMark />
            super-prompt
          </Link>
          <p className="max-w-sm text-sm text-muted-foreground">
            Score your prompts, rewrite them, and learn the techniques behind
            every improvement. No account needed.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="space-y-3">
            <p className="text-sm font-semibold">{col.title}</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
          A learning project built with Next.js, FastAPI, LangGraph and
          pgvector.
        </p>
      </div>
    </footer>
  );
}
