"use client";

import { m } from "motion/react";
import { Reveal } from "@/components/motion";

const steps = [
  {
    title: "Score it",
    body: "Your prompt is rated on clarity, context, constraints, format and examples, with feedback for each.",
  },
  {
    title: "Rewrite it",
    body: "An AI coach rewrites the prompt to fix the weakest areas, then checks that the new version scores higher.",
  },
  {
    title: "Learn why",
    body: "Every rewrite lists the prompting techniques behind it, with a link to the source, so you learn the pattern and not just the fix.",
  },
];

export function Workflow() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-heading"
      className="mx-auto max-w-6xl scroll-mt-20 space-y-10 px-4 py-16"
    >
      <Reveal inView>
        <div className="space-y-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Workflow
          </p>
          <h2
            id="workflow-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            How it works
          </h2>
          <p className="text-muted-foreground">
            Three steps from a vague prompt to one that works.
          </p>
        </div>
      </Reveal>
      <ol className="relative grid gap-4 md:grid-cols-3">
        <m.div
          aria-hidden
          className="absolute inset-x-[16%] top-11 hidden h-px origin-left bg-gradient-to-r from-transparent via-primary/50 to-transparent md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <Reveal inView delay={index * 0.12} className="h-full">
              <div className="h-full space-y-3 rounded-2xl border bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10">
                <span
                  aria-hidden
                  className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white shadow-md shadow-primary/25"
                >
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
