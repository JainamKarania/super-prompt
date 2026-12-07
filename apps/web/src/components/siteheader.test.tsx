import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "./SiteHeader";

vi.mock("next/navigation", () => ({ usePathname: () => "/history/abc" }));

describe("SiteHeader", () => {
  it("links to every main page", () => {
    render(<SiteHeader />);

    const hrefs = ["Analyze", "Dashboard", "History", "About"].map((name) =>
      screen.getByRole("link", { name }).getAttribute("href"),
    );
    expect(hrefs).toEqual(["/analyze", "/dashboard", "/history", "/about"]);
  });

  it("marks the current section as active", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: "History" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Analyze" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("links the brand to the home page and offers the theme switch", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("link", { name: /super-prompt/i })).toHaveAttribute(
      "href",
      "/",
    );
    expect(
      screen.getByRole("button", { name: /switch to dark mode/i }),
    ).toBeInTheDocument();
  });
});
