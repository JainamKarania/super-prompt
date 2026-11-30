import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("explains the five scoring areas", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /about super-prompt/i,
    );
    for (const area of ["Clarity", "Context", "Constraints", "Format", "Examples"]) {
      expect(screen.getByText(area)).toBeInTheDocument();
    }
  });

  it("has a privacy section that mentions what is stored", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { name: "Privacy" })).toBeInTheDocument();
    expect(screen.getByText(/no accounts/i)).toBeInTheDocument();
    expect(screen.getByText(/can delete any analysis/i)).toBeInTheDocument();
  });

  it("links to the analyzer", () => {
    render(<AboutPage />);

    expect(screen.getByRole("link", { name: /analyze a prompt/i })).toHaveAttribute(
      "href",
      "/analyze",
    );
  });
});
