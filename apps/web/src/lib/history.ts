import { ApiError } from "./api";
import { ownerHeaders } from "./owner";
import type { Analysis } from "./schema";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function deleteAnalysis(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/analyses/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: ownerHeaders(),
  });
  if (!res.ok) {
    throw new ApiError(`Delete failed with status ${res.status}`, res.status);
  }
}

export type SortOrder = "newest" | "oldest" | "highest" | "lowest";

export type HistoryFilters = {
  query: string;
  task: string;
  sort: SortOrder;
};

export const DEFAULT_FILTERS: HistoryFilters = {
  query: "",
  task: "all",
  sort: "newest",
};

export function filtersActive(filters: HistoryFilters): boolean {
  return filters.query.trim() !== "" || filters.task !== "all";
}

export function filterAnalyses(
  items: Analysis[],
  filters: HistoryFilters,
): Analysis[] {
  const query = filters.query.trim().toLowerCase();

  const matches = items.filter((a) => {
    const taskMatches = filters.task === "all" || a.task === filters.task;
    const textMatches =
      query === "" ||
      a.original.toLowerCase().includes(query) ||
      a.improved.toLowerCase().includes(query);
    return taskMatches && textMatches;
  });

    const time = (a: Analysis) => new Date(a.createdAt).getTime();
  const sorters: Record<SortOrder, (a: Analysis, b: Analysis) => number> = {
    newest: (a, b) => time(b) - time(a),
    oldest: (a, b) => time(a) - time(b),
    highest: (a, b) => b.overall - a.overall,
    lowest: (a, b) => a.overall - b.overall,
  };
  return [...matches].sort(sorters[filters.sort]);
}
