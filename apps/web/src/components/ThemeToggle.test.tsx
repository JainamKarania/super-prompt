import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("offers light, system and dark, with system selected by default", () => {
    render(<ThemeToggle />);

    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "System theme" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Light theme" })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: "Dark theme" })).not.toBeChecked();
  });

  it("switches to dark and remembers it", () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("radio", { name: "Dark theme" }));

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("theme")).toBe("dark");
    expect(screen.getByRole("radio", { name: "Dark theme" })).toBeChecked();
  });

  it("goes back to following the device", () => {
    window.localStorage.setItem("theme", "dark");
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("radio", { name: "System theme" }));

    expect(window.localStorage.getItem("theme")).toBeNull();
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("moves with the arrow keys", () => {
    render(<ThemeToggle />);
    const group = screen.getByRole("radiogroup", { name: "Theme" });

    fireEvent.keyDown(group, { key: "ArrowRight" });

    expect(screen.getByRole("radio", { name: "Dark theme" })).toBeChecked();
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(screen.getByRole("radio", { name: "System theme" })).toBeChecked();
  });

  it("keeps two toggles on one page in sync", () => {
    render(
      <>
        <ThemeToggle />
        <ThemeToggle />
      </>,
    );

    fireEvent.click(screen.getAllByRole("radio", { name: "Light theme" })[0]);

    for (const radio of screen.getAllByRole("radio", { name: "Light theme" })) {
      expect(radio).toBeChecked();
    }
  });
});
