import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TrendChart } from "./TrendChart";

describe("TrendChart", () => {
  it("renders nothing when there are no points", () => {
    const { container } = render(<TrendChart points={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("describes the scores for screen readers", () => {
    render(
      <TrendChart
        points={[
          { date: "2026-11-26", average: 5, count: 2 },
          { date: "2026-11-27", average: 8.5, count: 1 },
        ]}
      />,
    );

    const chart = screen.getByRole("img");
    expect(chart).toHaveAccessibleName(/2026-11-26: 5\.0 out of 10/);
    expect(chart).toHaveAccessibleName(/2026-11-27: 8\.5 out of 10/);
  });

  it("labels each bar with its score and short date", () => {
    render(
      <TrendChart points={[{ date: "2026-11-26", average: 5, count: 2 }]} />,
    );

    expect(screen.getByText("5.0")).toBeInTheDocument();
    expect(screen.getByText("11-26")).toBeInTheDocument();
  });
});
