import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "./Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/about" }));

describe("Navbar", () => {
  it("links to the home sections and the app", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "How it works" })).toHaveAttribute(
      "href",
      "/#how-it-works",
    );
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Open app" })).toHaveAttribute(
      "href",
      "/analyze",
    );
    expect(screen.getByRole("link", { name: /super-prompt/i })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("opens and closes the mobile menu", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Open menu" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });
});
