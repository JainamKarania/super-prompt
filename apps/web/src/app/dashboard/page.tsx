"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { StatCard } from "@/components/StatCard";
import { TrendChart } from "@/components/TrendChart";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { getStats, type Stats } from "@/lib/stats";

function score(value: number | null): string {
  return value === null ? "-" : value.toFixed(1);
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getStats()
      .then((result) => {
        if (!cancelled) setStats(result);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const weakest = stats?.dimensions[0];
  const topTask = stats?.tasks[0];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          How your prompts are improving over time.
        </p>
      </header>

      {stats === null && !failed && (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
      )}

      {failed && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Could not load your dashboard. Is the API running?
        </p>
      )}

      {stats && stats.total === 0 && (
        <div className="space-y-4 rounded-2xl border border-dashed p-10 text-center">
          <p className="text-muted-foreground">
            Nothing to show yet. Your numbers appear here after your first
            analysis.
          </p>
          <Link href="/analyze" className={buttonVariants({ size: "lg" })}>
            Analyze a prompt
          </Link>
        </div>
      )}

      {stats && stats.total > 0 && (
        <>
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Analyses" value={String(stats.total)} />
              <StatCard
                label="Average score"
                value={score(stats.averageScore)}
                hint="out of 10"
              />
              <StatCard
                label="Best score"
                value={score(stats.bestScore)}
                hint="out of 10"
              />
              <StatCard
                label="Most used task"
                value={topTask ? topTask.task : "-"}
                hint={topTask ? `${topTask.count} analyses` : undefined}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Score over time</CardTitle>
              </CardHeader>
              <CardContent>
                <TrendChart points={stats.trend} />
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.2}>
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Your prompting skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {weakest ? (
                  <p className="text-sm text-muted-foreground">
                    Your weakest area is{" "}
                    <span className="font-medium capitalize text-foreground">
                      {weakest.name}
                    </span>{" "}
                    (average {weakest.average.toFixed(1)} out of 10). Spend a
                    little more effort there next time.
                  </p>
                ) : null}
                {stats.dimensions.map((d) => (
                  <div key={d.name}>
                    <div className="flex justify-between text-sm font-medium capitalize">
                      <span>{d.name}</span>
                      <span>{d.average.toFixed(1)}/10</span>
                    </div>
                    <Progress
                      value={d.average * 10}
                      className={`mt-1.5 h-2 ${d.average >= 8 ? "*:bg-emerald-500" : d.average >= 5 ? "*:bg-amber-500" : "*:bg-rose-500"}`}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>

          {stats.techniques.length > 0 && (
            <Reveal delay={0.3}>
              <Card className="rounded-2xl">
                <CardHeader>
                  <CardTitle>Techniques suggested most often</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {stats.techniques.map((t) => (
                      <li
                        key={t.title}
                        className="flex items-center justify-between gap-4"
                      >
                        <span>{t.title}</span>
                        <span className="text-muted-foreground">
                          ×{t.count}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          )}
        </>
      )}
    </main>
  );
}
