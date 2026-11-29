import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Analysis } from "@/lib/schema";
import HistoryPage from "./page";

const mocks = vi.hoisted(() => ({
  listAnalyses: vi.fn(),
  deleteAnalysis: vi.fn(),
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  listAnalyses: mocks.listAnalyses,
}));
vi.mock("@/lib/history", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/history")>()),
  deleteAnalysis: mocks.deleteAnalysis,
}));
vi.mock("sonner", () => ({ toast: mocks.toast }));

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

const coffee = item("a1", "Write a blog post about coffee", "writing", 4, "2026-11-01T10:00:00Z");
const python = item("b2", "Fix this Python function", "coding", 8, "2026-11-03T10:00:00Z");
const report = item("c3", "Summarize the quarterly report", "analysis", 6, "2026-11-02T10:00:00Z");

function detailLinks(): string[] {
  return screen
    .getAllByRole("link")
    .map((l) => l.getAttribute("href") ?? "")
    .filter((href) => href.startsWith("/history/"));
}

describe("HistoryPage", () => {
  beforeEach(() => {
    mocks.listAnalyses.mockReset();
    mocks.deleteAnalysis.mockReset();
    mocks.toast.success.mockReset();
    mocks.toast.error.mockReset();
  });

  it("lists analyses newest first with links to their detail pages", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python, report]);
    render(<HistoryPage />);

    expect(await screen.findByText("Fix this Python function")).toBeInTheDocument();
    expect(screen.getByText("8.0 / 10")).toBeInTheDocument();
    expect(detailLinks()).toEqual(["/history/b2", "/history/c3", "/history/a1"]);
  });

  it("shows an empty state that links to the analyzer", async () => {
    mocks.listAnalyses.mockResolvedValue([]);
    render(<HistoryPage />);

    const link = await screen.findByRole("link", { name: /analyze your first prompt/i });
    expect(link).toHaveAttribute("href", "/analyze");
    expect(screen.queryByLabelText("Search your analyses")).not.toBeInTheDocument();
  });

  it("shows an error message when the API cannot be reached", async () => {
    mocks.listAnalyses.mockRejectedValue(new Error("network"));
    render(<HistoryPage />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/could not load your history/i);
  });

  it("filters by search text", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python, report]);
    render(<HistoryPage />);
    await screen.findByText("Fix this Python function");

    fireEvent.change(screen.getByLabelText("Search your analyses"), {
      target: { value: "python" },
    });

    expect(detailLinks()).toEqual(["/history/b2"]);
    expect(screen.getByText("Showing 1 of 3")).toBeInTheDocument();
  });

  it("filters by task", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python, report]);
    render(<HistoryPage />);
    await screen.findByText("Fix this Python function");

    fireEvent.change(screen.getByLabelText("Filter by task"), {
      target: { value: "writing" },
    });

    expect(detailLinks()).toEqual(["/history/a1"]);
  });

  it("sorts by highest score", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python, report]);
    render(<HistoryPage />);
    await screen.findByText("Fix this Python function");

    fireEvent.change(screen.getByLabelText("Sort analyses"), {
      target: { value: "lowest" },
    });

    expect(detailLinks()).toEqual(["/history/a1", "/history/c3", "/history/b2"]);
  });

  it("explains when nothing matches and lets you clear the filters", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python]);
    render(<HistoryPage />);
    await screen.findByText("Fix this Python function");

    fireEvent.change(screen.getByLabelText("Search your analyses"), {
      target: { value: "zzz" },
    });
    expect(screen.getByText(/no analyses match your filters/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /clear filters/i }));

    expect(detailLinks()).toHaveLength(2);
  });

  it("deletes an analysis after a confirmation click", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee, python]);
    mocks.deleteAnalysis.mockResolvedValue(undefined);
    render(<HistoryPage />);
    await screen.findByText("Fix this Python function");

    fireEvent.click(screen.getByRole("button", { name: /delete: fix this python/i }));
    expect(mocks.deleteAnalysis).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /confirm delete/i }));

    await waitFor(() => expect(mocks.deleteAnalysis).toHaveBeenCalledWith("b2"));
    await waitFor(() =>
      expect(screen.queryByText("Fix this Python function")).not.toBeInTheDocument(),
    );
    expect(mocks.toast.success).toHaveBeenCalledWith("Analysis deleted");
    expect(screen.getByText("Write a blog post about coffee")).toBeInTheDocument();
  });

  it("does not delete when you cancel", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee]);
    render(<HistoryPage />);
    await screen.findByText("Write a blog post about coffee");

    fireEvent.click(screen.getByRole("button", { name: /delete: write a blog/i }));
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));

    expect(mocks.deleteAnalysis).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /delete: write a blog/i })).toBeInTheDocument();
  });

  it("keeps the analysis and shows an error when deleting fails", async () => {
    mocks.listAnalyses.mockResolvedValue([coffee]);
    mocks.deleteAnalysis.mockRejectedValue(new Error("network"));
    render(<HistoryPage />);
    await screen.findByText("Write a blog post about coffee");

    fireEvent.click(screen.getByRole("button", { name: /delete: write a blog/i }));
    fireEvent.click(screen.getByRole("button", { name: /confirm delete/i }));

    await waitFor(() => expect(mocks.toast.error).toHaveBeenCalled());
    expect(screen.getByText("Write a blog post about coffee")).toBeInTheDocument();
    expect(mocks.toast.success).not.toHaveBeenCalled();
  });
});
