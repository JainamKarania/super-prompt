import Link from "next/link";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const preview = [
  { name: "Clarity", before: 4, after: 9 },
  { name: "Context", before: 2, after: 8 },
  { name: "Constraints", before: 1, after: 8 },
  { name: "Format", before: 1, after: 9 },
  { name: "Examples", before: 0, after: 7 },
];

function Bar({ value, tone }: { value: number; tone: "muted" | "primary" }) {
  return (
    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
      <div
        className={cn(
          "h-full rounded-full",
          tone === "primary"
            ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500"
            : "bg-muted-foreground/40",
        )}
        style={{ width: `${value * 10}%` }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-40" />
      <div className="space-y-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Free to use · no sign-up
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Write <span className="text-gradient">better prompts.</span> Get
            better answers.
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="max-w-lg text-lg text-muted-foreground">
            Paste a prompt and super-prompt scores it, rewrites it, and shows
            you which techniques made it better.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/analyze"
              className={cn(
                buttonVariants({ size: "lg" }),
                "shadow-lg shadow-primary/25",
              )}
            >
              Analyze a prompt
            </Link>
            <Link
              href="/#how-it-works"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              See how it works
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div
          aria-label="Example score improvement"
          className="rounded-2xl border bg-card/80 p-5 shadow-xl shadow-primary/10 backdrop-blur"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-sm font-medium">Write a blog post about coffee</p>
            <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
              1.6 → 8.2
            </span>
          </div>
          <ul className="space-y-3">
            {preview.map((row) => (
              <li key={row.name} className="space-y-1.5">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{row.name}</span>
                  <span>
                    {row.before} → {row.after}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Bar value={row.before} tone="muted" />
                  <Bar value={row.after} tone="primary" />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Illustrative example. Your scores come from the AI coach.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
