"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Reveal } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { listAnalyses } from "@/lib/api";
import {
  DEFAULT_FILTERS,
  deleteAnalysis,
  filterAnalyses,
  filtersActive,
  type HistoryFilters,
  type SortOrder,
} from "@/lib/history";
import type { Analysis } from "@/lib/schema";

const controlClass =
  "h-10 rounded-xl border bg-card px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

export default function HistoryPage() {
  const [items, setItems] = useState<Analysis[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filters, setFilters] = useState<HistoryFilters>(DEFAULT_FILTERS);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    listAnalyses()
      .then((result) => {
        if (!cancelled) setItems(result);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tasks = useMemo(
    () => [...new Set((items ?? []).map((a) => a.task))].sort(),
    [items],
  );
  const visible = useMemo(
    () => filterAnalyses(items ?? [], filters),
    [items, filters],
  );

  async function confirmDelete(id: string) {
    setDeletingId(id);
    try {
      await deleteAnalysis(id);
      setItems((current) => (current ?? []).filter((a) => a.id !== id));
      toast.success("Analysis deleted");
    } catch {
      toast.error("Could not delete this analysis. Please try again.");
    } finally {
      setDeletingId(null);
      setConfirmingId(null);
    }
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">History</h1>
        <p className="text-muted-foreground">
          Every prompt you have analyzed in this browser.
        </p>
      </header>

      {items === null && !failed && (
        <Skeleton className="h-24 w-full rounded-2xl" />
      )}

      {failed && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Could not load your history. Is the API running?
        </p>
      )}

      {items?.length === 0 && (
        <p className="text-muted-foreground">
          No analyses yet.{" "}
          <Link href="/analyze" className="underline">
            Analyze your first prompt
          </Link>
          .
        </p>
      )}

      {items && items.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              aria-label="Search your analyses"
              placeholder="Search prompts..."
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              className={`${controlClass} w-full sm:max-w-xs`}
            />
            <select
              aria-label="Filter by task"
              value={filters.task}
              onChange={(e) => setFilters({ ...filters, task: e.target.value })}
              className={`${controlClass} capitalize`}
            >
              <option value="all">All tasks</option>
              {tasks.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort analyses"
              value={filters.sort}
              onChange={(e) =>
                setFilters({ ...filters, sort: e.target.value as SortOrder })
              }
              className={controlClass}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="highest">Highest score</option>
              <option value="lowest">Lowest score</option>
            </select>
          </div>

          {filtersActive(filters) && (
            <p className="text-sm text-muted-foreground">
              Showing {visible.length} of {items.length}
            </p>
          )}

          {visible.length === 0 && (
            <div className="space-y-3">
              <p className="text-muted-foreground">
                No analyses match your filters.
              </p>
              <Button variant="outline" onClick={() => setFilters(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            </div>
          )}

          {visible.map((a, index) => {
            const confirming = confirmingId === a.id;
            const deleting = deletingId === a.id;
            return (
              <Reveal key={a.id} delay={Math.min(index * 0.05, 0.4)}>
                <Card className="rounded-2xl transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/10">
                  <CardContent className="flex items-start justify-between gap-4 pt-6">
                    <Link href={`/history/${a.id}`} className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm">{a.original}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(a.createdAt).toLocaleString()} ·{" "}
                        <span className="capitalize">{a.task}</span>
                      </p>
                    </Link>
                    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                      <Badge
                        className={
                          a.overall >= 8
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : a.overall >= 5
                              ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                              : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                        }
                      >
                        {a.overall.toFixed(1)} / 10
                      </Badge>
                      {confirming ? (
                        <>
                          <Button
                            size="sm"
                            variant="destructive"
                            disabled={deleting}
                            onClick={() => confirmDelete(a.id)}
                          >
                            {deleting ? "Deleting..." : "Confirm delete"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={deleting}
                            onClick={() => setConfirmingId(null)}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Delete: ${a.original.slice(0, 40)}`}
                          onClick={() => setConfirmingId(a.id)}
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </>
      )}
    </main>
  );
}
