import Link from "next/link";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: "①",
    title: "Score it",
    body: "Your prompt is rated on clarity, context, constraints, format and examples, with feedback for each.",
  },
  {
    icon: "②",
    title: "Rewrite it",
    body: "An AI coach rewrites the prompt to fix the weakest areas, then checks that the new version scores higher.",
  },
  {
    icon: "③",
    title: "Learn why",
    body: "Every rewrite lists the prompting techniques behind it, with a link to the source, so you learn the pattern and not just the fix.",
  },
];

const preview = [
  { name: "Clarity", before: 4, after: 9 },
  { name: "Context", before: 2, after: 8 },
  { name: "Constraints", before: 1, after: 8 },
  { name: "Format", before: 1, after: 9 },
  { name: "Examples", before: 0, after: 7 },
];

const features = [
  {
    title: "Five-point scoring",
    body: "A strict 0 to 10 score per area, so a vague prompt can't hide.",
  },
  {
    title: "Grounded in real guidance",
    body: "Rewrites use techniques retrieved from prompt-engineering notes, each with its source.",
  },
  {
    title: "Verified improvement",
    body: "The rewrite is scored again. If it isn't better, the coach tries once more.",
  },
  {
    title: "Private by design",
    body: "No account needed. Your history is tied to a random ID in your browser.",
  },
];

function Bar({ value, tone }: { value: number; tone: "muted" | "primary" }) {
  return (
    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
      <div
        className={cn(
          "h-full rounded-full",
          tone === "primary"
            ? "bg-linear-to-r from-indigo-500 to-fuchsia-500"
            : "bg-muted-foreground/40",
        )}
        style={{ width: `${value * 10}%` }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      <section className="relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div
          aria-hidden
          className="bg-grid absolute inset-0 -z-10 opacity-40"
        />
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
              <a
                href="#how-it-works"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                See how it works
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div
            aria-label="Example score improvement"
            className="rounded-2xl border bg-card/80 p-5 shadow-xl shadow-primary/10 backdrop-blur"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium">Write a blog post about coffee</p>
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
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

      <section id="how-it-works" className="scroll-mt-20 space-y-8 py-14">
        <Reveal inView>
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
            <p className="text-muted-foreground">
              Three steps from vague prompt to a prompt that works.
            </p>
          </div>
        </Reveal>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal inView delay={index * 0.12} className="h-full">
                <div className="group h-full space-y-3 rounded-2xl border bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
                  <span
                    aria-hidden
                    className="flex size-10 items-center justify-center rounded-xl bg-accent text-lg text-accent-foreground"
                  >
                    {step.icon}
                  </span>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-8 py-14">
        <Reveal inView>
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Before and after
          </h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal inView className="h-full">
            <div className="h-full space-y-3 rounded-2xl border bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Before
              </p>
              <p className="text-sm">Write a blog post about coffee.</p>
            </div>
          </Reveal>
          <Reveal inView delay={0.2} className="h-full">
            <div className="h-full space-y-3 rounded-2xl border border-primary/40 bg-accent/40 p-6 shadow-lg shadow-primary/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                After
              </p>
              <p className="text-sm">
                You are an experienced food writer. Write a 600-word blog post
                about how beginners can brew better coffee at home. Use a
                friendly tone, a short intro, three numbered tips with one
                example each, and a one-sentence takeaway. Format it with
                Markdown headings.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal inView>
          <p className="text-center text-sm text-muted-foreground">
            The rewrite adds a role, an audience, constraints and an output
            format, which are the things most prompts are missing.
          </p>
        </Reveal>
      </section>

      <section className="py-14">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, index) => (
            <li key={f.title}>
              <Reveal inView delay={index * 0.08} className="h-full">
                <div className="h-full space-y-1.5 rounded-2xl border bg-card p-5">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-14">
        <Reveal inView>
          <div className="relative overflow-hidden rounded-3xl border bg-linear-to-br from-indigo-500/15 via-fuchsia-500/10 to-transparent p-10 text-center md:p-14">
            <h2 className="text-3xl font-bold tracking-tight">
              Try it on your own prompt
            </h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
              It takes a few seconds, and you don&apos;t need an account.
            </p>
            <Link
              href="/analyze"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 shadow-lg shadow-primary/25",
              )}
            >
              Analyze a prompt
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
