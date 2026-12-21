"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const AREAS = ["Clarity", "Context", "Constraints", "Format", "Examples"];

const DEMO = {
  before: {
    label: "Before",
    prompt: "Write a blog post about coffee.",
    score: 1.6,
    bars: [4, 2, 1, 1, 0],
    added: [] as string[],
  },
  after: {
    label: "After",
    prompt:
      "You are an experienced food writer. Write a 600-word post on brewing better coffee at home, for beginners. Friendly tone, three numbered tips with one example each, Markdown headings.",
    score: 8.2,
    bars: [9, 8, 8, 9, 7],
    added: ["Role", "Audience", "Constraints", "Format"],
  },
};

type Phase = keyof typeof DEMO;

/** Soft floating color blobs behind the hero. Decorative only. */
export function HeroBackdrop() {
  const reduce = useReducedMotion();
  const float = (distance: number, duration: number) =>
    reduce
      ? undefined
      : {
          y: [0, distance, 0],
          x: [0, distance / 2, 0],
          transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <m.div
        animate={float(30, 9)}
        className="absolute -left-24 top-10 size-72 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <m.div
        animate={float(-26, 11)}
        className="absolute -right-20 top-32 size-80 rounded-full bg-fuchsia-500/20 blur-3xl"
      />
    </div>
  );
}

/** A looping before/after demo: the prompt, its scores and what was added. */
export function HeroDemo() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("before");

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(
      () => setPhase((p) => (p === "before" ? "after" : "before")),
      4200,
    );
    return () => clearInterval(timer);
  }, [reduce]);

  const shown: Phase = reduce ? "after" : phase;
  const data = DEMO[shown];

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="Example score improvement"
        className="rounded-2xl border bg-card/80 p-5 shadow-xl shadow-primary/10 backdrop-blur"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
              shown === "after"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            {data.label}
          </span>
          <AnimatePresence mode="wait">
            <m.span
              key={data.score}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-gradient text-2xl font-bold"
            >
              {data.score.toFixed(1)}
              <span className="text-sm font-medium text-muted-foreground">
                {" "}
                / 10
              </span>
            </m.span>
          </AnimatePresence>
        </div>

        <div className="min-h-28 sm:min-h-24">
          <AnimatePresence mode="wait">
            <m.p
              key={shown}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl bg-muted/50 p-3 text-sm"
            >
              {data.prompt}
            </m.p>
          </AnimatePresence>
        </div>

        <ul className="mt-3 space-y-2.5">
          {AREAS.map((name, i) => (
            <li key={name} className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{name}</span>
                <span>{data.bars[i]}/10</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <m.div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                  initial={false}
                  animate={{ width: `${data.bars[i] * 10}%` }}
                  transition={{ type: "spring", stiffness: 90, damping: 18, delay: i * 0.05 }}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex min-h-7 flex-wrap gap-1.5">
          <AnimatePresence>
            {data.added.map((tag, i) => (
              <m.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
              >
                + {tag}
              </m.span>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Illustrative example. Your scores come from the AI coach.
        </p>
      </div>
    </div>
  );
}
