import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground">
        <p>
          <span className="font-semibold text-foreground">super-prompt</span>{" "}
          · a learning project built with Next.js, FastAPI, LangGraph and
          pgvector.
        </p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link href="/about" className="hover:text-foreground">
            About and privacy
          </Link>
          <Link href="/analyze" className="hover:text-foreground">
            Try it
          </Link>
        </nav>
      </div>
    </footer>
  );
}
