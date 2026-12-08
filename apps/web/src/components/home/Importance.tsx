import { Reveal } from "@/components/motion";

const reasons = [
  {
    title: "Fewer retries",
    body: "A prompt that states the goal, audience and format gets a usable answer the first time, instead of five rounds of fixing.",
  },
  {
    title: "Clearer thinking",
    body: "Scoring a prompt on five areas shows which one you skipped, so you notice the gap before the AI does.",
  },
  {
    title: "Skills that transfer",
    body: "The techniques behind each rewrite work in any AI tool, so what you learn here helps everywhere you prompt.",
  },
];

const example = [
  { label: "Before", text: "Write a blog post about coffee.", highlight: false },
  {
    label: "After",
    text: "You are an experienced food writer. Write a 600-word blog post about how beginners can brew better coffee at home. Use a friendly tone, three numbered tips with one example each, and Markdown headings.",
    highlight: true,
  },
];

export function Importance() {
  return (
    <section
      id="why"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16"
    >
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <Reveal inView>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Why it matters
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              The prompt decides the answer
            </h2>
            <p className="mt-2 text-muted-foreground">
              AI tools do what you ask, not what you meant. Most weak answers
              start with a prompt that is missing something simple.
            </p>
          </Reveal>
          <ul className="space-y-4">
            {reasons.map((r, index) => (
              <li key={r.title}>
                <Reveal inView delay={index * 0.1}>
                  <div className="flex gap-4">
                    <span
                      aria-hidden
                      className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground"
                    >
                      ✓
                    </span>
                    <div>
                      <h3 className="font-semibold">{r.title}</h3>
                      <p className="text-sm text-muted-foreground">{r.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          {example.map((e, index) => (
            <Reveal key={e.label} inView delay={index * 0.2}>
              <div
                className={
                  e.highlight
                    ? "space-y-2 rounded-2xl border border-primary/40 bg-accent/40 p-6 shadow-lg shadow-primary/10"
                    : "space-y-2 rounded-2xl border bg-card p-6"
                }
              >
                <p
                  className={
                    e.highlight
                      ? "text-xs font-semibold uppercase tracking-wider text-primary"
                      : "text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  }
                >
                  {e.label}
                </p>
                <p className="text-sm">{e.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal inView>
            <p className="text-sm text-muted-foreground">
              The rewrite adds a role, an audience, constraints and an output
              format, which are the things most prompts are missing.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
