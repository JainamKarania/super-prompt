import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Stats } from "@/lib/stats";
import DashboardPage from "./page";

const getStats = vi.hoisted(() => vi.fn());
vi.mock("@/lib/stats", () => ({ getStats }));

const stats: Stats = {
  total: 12,
  averageScore: 6.5,
  bestScore: 9,
  trend: [
    { date: "2026-11-26", average: 5, count: 2 },
    { date: "2026-11-27", average: 8, count: 1 },
  ],
  dimensions: [
    { name: "context", average: 3.2 },
    { name: "clarity", average: 7.8 },
  ],
  techniques: [
    { title: "Assign a role", source: "https://example.com/role", count: 5 },
  ],
  tasks: [
    { task: "writing", count: 9 },
    { task: "coding", count: 3 },
  ],
};

describe("DashboardPage", () => {
  beforeEach(() => {
    getStats.mockReset();
  });

  it("shows the numbers, the weakest area and the techniques", async () => {
    getStats.mockResolvedValue(stats);
    render(<DashboardPage />);

    expect(await screen.findByText("12")).toBeInTheDocument();
    expect(screen.getByText("6.5")).toBeInTheDocument();
    expect(screen.getByText("9.0")).toBeInTheDocument();
    expect(screen.getByText("writing")).toBeInTheDocument();
    expect(screen.getByText(/your weakest area is/i)).toHaveTextContent(
      /context/,
    );
    expect(screen.getByText("Assign a role")).toBeInTheDocument();
    expect(screen.getByText("×5")).toBeInTheDocument();
  });

  it("invites you to analyze a prompt when there is no data", async () => {
    getStats.mockResolvedValue({
      total: 0,
      averageScore: null,
      bestScore: null,
      trend: [],
      dimensions: [],
      techniques: [],
      tasks: [],
    } satisfies Stats);
    render(<DashboardPage />);

    const link = await screen.findByRole("link", { name: /analyze a prompt/i });
    expect(link).toHaveAttribute("href", "/analyze");
    expect(screen.queryByText("Score over time")).not.toBeInTheDocument();
  });

  it("shows an error message when the API cannot be reached", async () => {
    getStats.mockRejectedValue(new Error("network"));
    render(<DashboardPage />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /could not load your dashboard/i,
    );
  });
});
