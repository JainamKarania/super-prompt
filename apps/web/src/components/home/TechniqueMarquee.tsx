"use client";

import { m, useReducedMotion } from "motion/react";

export const TECHNIQUES = [
  "State the goal",
  "Give context",
  "Set constraints",
  "Output format",
  "Show examples",
  "Use delimiters",
  "Assign a role",
  "Break into steps",
  "Reason before answering",
  "Say what to do",
];

function Chip({ label }: { label: string }) {
  return (
    <li className="shrink-0 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
      {label}
    </li>
  );
}

/** A slow scrolling row of the techniques the coach draws on. */
export function TechniqueMarquee() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Prompting techniques covered"
      className="mx-auto max-w-6xl px-4 py-6"
    >
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Techniques the coach draws on
      </p>
      {reduce ? (
        <ul className="flex flex-wrap justify-center gap-2">
          {TECHNIQUES.map((t) => (
            <Chip key={t} label={t} />
          ))}
        </ul>
      ) : (
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <m.div
            className="flex w-max gap-2"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            <ul className="flex shrink-0 gap-2">
              {TECHNIQUES.map((t) => (
                <Chip key={t} label={t} />
              ))}
            </ul>
            <ul aria-hidden className="flex shrink-0 gap-2 pr-2">
              {TECHNIQUES.map((t) => (
                <Chip key={t} label={t} />
              ))}
            </ul>
          </m.div>
        </div>
      )}
    </section>
  );
}
