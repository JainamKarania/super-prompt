"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Analysis } from "@/lib/schema";

function band(score: number) {
  if (score >= 8) return { label: "Strong", bar: "[&>*]:bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" };
  if (score >= 5) return { label: "Okay", bar: "[&>*]:bg-amber-500", text: "text-amber-600 dark:text-amber-400" };
  return { label: "Weak", bar: "[&>*]:bg-rose-500", text: "text-rose-600 dark:text-rose-400" };
}

/** A progress bar that fills from empty to its value shortly after it appears. */
function AnimatedProgress({
  value,
  delay,
  className,
}: {
  value: number;
  delay: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    const timer = setTimeout(() => setShown(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return <Progress value={shown} className={cn("mt-1.5 h-2", className)} />;
}

export function ScoreCard({ analysis }: { analysis: Analysis }) {
  const overall = band(analysis.overall);

  return (
    <Card className="rounded-2xl">
      <CardContent className="space-y-6">
        <div className="flex items-center gap-5">
          <div
            aria-hidden
            className="flex size-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-primary/25"
          >
            <span className="text-3xl font-bold leading-none">
              {analysis.overall.toFixed(1)}
            </span>
            <span className="text-[10px] uppercase tracking-wider opacity-80">
              of 10
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold">
              Overall score: {analysis.overall.toFixed(1)} / 10
            </h2>
            <p className={cn("text-sm font-medium", overall.text)}>
              {overall.label} prompt
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {analysis.dimensions.map((d, index) => {
            const b = band(d.score);
            return (
              <div key={d.name}>
                <div className="flex items-center justify-between text-sm font-medium capitalize">
                  <span>{d.name}</span>
                  <span className={b.text}>{d.score}/10</span>
                </div>
                <AnimatedProgress
                  value={d.score * 10}
                  delay={0.2 + index * 0.1}
                  className={b.bar}
                />
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {d.feedback}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
