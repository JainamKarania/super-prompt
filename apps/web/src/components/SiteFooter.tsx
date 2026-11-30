import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 p-4 text-sm text-muted-foreground">
        <p>
          super-prompt is a learning project built with Next.js, FastAPI,
          LangGraph and pgvector.
        </p>
        <Link href="/about" className="underline underline-offset-4">
          About and privacy
        </Link>
      </div>
    </footer>
  );
}
