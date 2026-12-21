"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

const TASKS = [
  {
    id: "writing",
    name: "Writing",
    blurb: "Emails, posts and summaries, with tone, audience and length pinned down.",
    before: "Write an email to my landlord about the broken heater.",
    after:
      "You are a polite tenant writing to a landlord. Write a short email (under 120 words) reporting that the living room heater stopped working on Monday. Ask for a repair date this week. Keep the tone firm but friendly.",
    adds: ["Role", "Context", "Length limit", "Tone"],
  },
  {
    id: "coding",
    name: "Coding",
    blurb: "Debugging and reviews, with the language, the error and the goal stated.",
    before: "Fix my React code, it is not working.",
    after:
      "You are a senior React developer. My component re-renders in an infinite loop after I added a useEffect that sets state. The code is between <code> tags below. Explain the cause in two sentences, then show the corrected code in a fenced block.",
    adds: ["Role", "Error described", "Delimiters", "Output format"],
  },
  {
    id: "analysis",
    name: "Analysis",
    blurb: "Data questions and comparisons, with the question and answer shape defined.",
    before: "Analyze my sales data and tell me what is going on.",
    after:
      "You are a data analyst. Monthly sales for 2025 are between <data> tags below. Find the three biggest month-over-month changes and one likely cause for each. Answer as a table with columns Month, Change and Likely cause, then a two-sentence summary.",
    adds: ["Role", "Delimiters", "Specific question", "Table format"],
  },
];

const EXTRAS = [
  "Works with any AI tool, since the rewritten prompt is plain text you copy.",
  "Search, filter and revisit every past analysis in History.",
  "Track your average score and weakest area on the Dashboard.",
  "Light and dark mode, and a layout that works on phones.",
];

export function Flexibility() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const task = TASKS[active];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + TASKS.length) % TASKS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="flexibility"
      aria-labelledby="flexibility-heading"
      className="mx-auto max-w-6xl scroll-mt-20 space-y-10 px-4 py-16"
    >
      <Reveal inView>
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Flexibility
          </p>
          <h2
            id="flexibility-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Made for the way you prompt
          </h2>
          <p className="text-muted-foreground">
            Pick a task type and see what the coaching looks like.
          </p>
        </div>
      </Reveal>

      <Reveal inView>
        <div className="mx-auto max-w-3xl space-y-5">
          <div
            role="tablist"
            aria-label="Task types"
            onKeyDown={onKeyDown}
            className="mx-auto flex w-fit gap-1 rounded-full border bg-card p-1"
          >
            {TASKS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active === i
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === i && (
                  <m.span
                    layoutId="task-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {t.name}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`panel-${task.id}`}
            aria-labelledby={`tab-${task.id}`}
          >
            <AnimatePresence mode="wait">
              <m.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <p className="text-center text-sm text-muted-foreground">
                  {task.blurb}
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 rounded-2xl border bg-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Before
                    </p>
                    <p className="text-sm">{task.before}</p>
                  </div>
                  <div className="space-y-2 rounded-2xl border border-primary/40 bg-accent/40 p-5 shadow-lg shadow-primary/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      After
                    </p>
                    <p className="text-sm">{task.after}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap justify-center gap-2">
                  {task.adds.map((a) => (
                    <li
                      key={a}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      + {a}
                    </li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>

      <Reveal inView>
        <ul className="grid gap-3 rounded-2xl border bg-card/60 p-6 text-sm sm:grid-cols-2">
          {EXTRAS.map((x) => (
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
