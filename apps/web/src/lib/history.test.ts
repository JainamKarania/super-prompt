import { describe, expect, it } from "vitest";
import {
  DEFAULT_FILTERS,
  filterAnalyses,
  filtersActive,
  type HistoryFilters,
} from "./history";
import type { Analysis } from "./schema";

function item(
  id: string,
  original: string,
  task: string,
  overall: number,
  createdAt: string,
): Analysis {
  return {
    id,
    original,
    improved: `Improved: ${original}`,
    task,
    overall,
    createdAt,
  } as unknown as Analysis;
}

const items = [
  item("a", "Write a blog post about coffee", "writing", 4, "2026-11-01T10:00:00Z"),
  item("b", "Fix this Python function", "coding", 8, "2026-11-03T10:00:00Z"),
  item("c", "Summarize the quarterly report", "analysis", 6, "2026-11-02T10:00:00Z"),
];

function run(overrides: Partial<HistoryFilters>): string[] {
  return filterAnalyses(items, { ...DEFAULT_FILTERS, ...overrides }).map(
    (a) => a.id,
  );
}

describe("filterAnalyses", () => {
  it("sorts newest first by default", () => {
    expect(run({})).toEqual(["b", "c", "a"]);
  });

  it("sorts oldest first", () => {
    expect(run({ sort: "oldest" })).toEqual(["a", "c", "b"]);
  });

  it("sorts by highest and lowest score", () => {
    expect(run({ sort: "highest" })).toEqual(["b", "c", "a"]);
    expect(run({ sort: "lowest" })).toEqual(["a", "c", "b"]);
  });

  it("searches the original and the improved text, ignoring case", () => {
    expect(run({ query: "PYTHON" })).toEqual(["b"]);
    expect(run({ query: "improved: summarize" })).toEqual(["c"]);
  });

  it("ignores surrounding spaces in the search", () => {
    expect(run({ query: "  coffee  " })).toEqual(["a"]);
  });

  it("filters by task", () => {
    expect(run({ task: "coding" })).toEqual(["b"]);
  });

  it("combines search and task", () => {
    expect(run({ query: "report", task: "writing" })).toEqual([]);
  });

  it("does not change the original list", () => {
    const copy = [...items];
    filterAnalyses(items, { ...DEFAULT_FILTERS, sort: "oldest" });

    expect(items).toEqual(copy);
  });
});

describe("filtersActive", () => {
  it("is false for the defaults and for a sort-only change", () => {
    expect(filtersActive(DEFAULT_FILTERS)).toBe(false);
    expect(filtersActive({ ...DEFAULT_FILTERS, sort: "oldest" })).toBe(false);
  });

  it("is true when searching or filtering by task", () => {
    expect(filtersActive({ ...DEFAULT_FILTERS, query: "x" })).toBe(true);
    expect(filtersActive({ ...DEFAULT_FILTERS, task: "coding" })).toBe(true);
  });
});
