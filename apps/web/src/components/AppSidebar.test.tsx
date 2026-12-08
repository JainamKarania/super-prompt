import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppSidebar } from "./AppSidebar";

vi.mock("next/navigation", () => ({ usePathname: () => "/history/abc" }));

describe("AppSidebar", () => {
  it("links to the app pages and marks the current section", () => {
    render(<AppSidebar />);
    const nav = screen.getByRole("navigation", { name: "App" });

    const analyze = nav.querySelector('a[href="/analyze"]');
    const history = nav.querySelector('a[href="/history"]');
    expect(analyze).not.toBeNull();
    expect(nav.querySelector('a[href="/dashboard"]')).not.toBeNull();
    expect(history).toHaveAttribute("aria-current", "page");
    expect(analyze).not.toHaveAttribute("aria-current");
  });

  it("opens the phone menu on demand", () => {
    render(<AppSidebar />);

    expect(screen.queryByRole("navigation", { name: "App menu" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("navigation", { name: "App menu" })).toBeInTheDocument();
  });
});
