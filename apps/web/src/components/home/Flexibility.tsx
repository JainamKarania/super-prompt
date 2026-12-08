import { Reveal } from "@/components/motion";

const tasks = [
  {
    name: "Writing",
    body: "Blog posts, emails, summaries and social posts. Tone, audience and length get pinned down.",
    example: "Write an email to my landlord about the broken heater.",
  },
  {
    name: "Coding",
    body: "Debugging, reviews and new features. The language, the error and the expected behaviour get stated.",
    example: "Fix my React code, it is not working.",
  },
  {
    name: "Analysis",
    body: "Data questions, comparisons and research. The question, the data and the output shape get defined.",
    example: "Analyze my sales data and tell me what is going on.",
  },
];

const extras = [
  "Works with any AI tool, since the rewritten prompt is plain text you copy.",
  "Search, filter and revisit every past analysis in History.",
  "Track your average score and weakest area on the Dashboard.",
  "Light and dark mode, and a layout that works on phones.",
];

export function Flexibility() {
  return (
    <section
      id="flexibility"
      className="mx-auto max-w-6xl scroll-mt-20 space-y-10 px-4 py-16"
    >
      <Reveal inView>
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Flexibility
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Made for the way you prompt
          </h2>
          <p className="text-muted-foreground">
            Pick a task type and get coaching that fits it.
          </p>
        </div>
      </Reveal>

      <ul className="grid gap-4 md:grid-cols-3">
        {tasks.map((t, index) => (
          <li key={t.name}>
            <Reveal inView delay={index * 0.1} className="h-full">
              <div className="h-full space-y-3 rounded-2xl border bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
                <h3 className="text-lg font-semibold">{t.name}</h3>
                <p className="text-sm text-muted-foreground">{t.body}</p>
                <p className="rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                  “{t.example}”
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal inView>
        <ul className="grid gap-3 rounded-2xl border bg-card/60 p-6 text-sm sm:grid-cols-2">
          {extras.map((x) => (
            <li key={x} className="flex gap-2 text-muted-foreground">
              <span aria-hidden className="text-primary">
                ✓
              </span>
              {x}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
