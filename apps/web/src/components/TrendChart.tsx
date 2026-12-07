"use client";

import { motion, useReducedMotion } from "motion/react";

export type TrendPoint = { date: string; average: number; count: number };

/** Average score per day as simple bars. Scores run from 0 to 10. */
export function TrendChart({ points }: { points: TrendPoint[] }) {
  const reduceMotion = useReducedMotion();

  if (points.length === 0) return null;

  const summary = points
    .map((p) => `${p.date}: ${p.average.toFixed(1)} out of 10`)
    .join(", ");

  return (
    <div
      role="img"
      aria-label={`Average score per day. ${summary}`}
      className="flex items-end gap-2 rounded-xl bg-muted/30 p-3"
    >
      {points.map((p, index) => {
        const height = `${Math.max(p.average, 0) * 10}%`;
        return (
          <div
            key={p.date}
            aria-hidden
            className="flex min-w-0 flex-1 flex-col items-center gap-1"
          >
            <span className="text-xs text-muted-foreground">
              {p.average.toFixed(1)}
            </span>
            <div className="flex h-32 w-full items-end">
              <motion.div
                className="w-full rounded-t-md bg-gradient-to-t from-indigo-500 to-fuchsia-500"
                initial={{ height: reduceMotion ? height : "0%" }}
                animate={{ height }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {p.date.slice(5)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
