import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SiteShell, isAppRoute } from "./SiteShell";

const pathname = vi.hoisted(() => ({ value: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.value }));

describe("isAppRoute", () => {
  it("treats the analyzer, dashboard and history as app pages", () => {
    expect(isAppRoute("/analyze")).toBe(true);
    expect(isAppRoute("/dashboard")).toBe(true);
    expect(isAppRoute("/history/abc")).toBe(true);
  });

  it("treats everything else as public", () => {
    expect(isAppRoute("/")).toBe(false);
    expect(isAppRoute("/about")).toBe(false);
    expect(isAppRoute("/analyzer-tips")).toBe(false);
    expect(isAppRoute("/nope")).toBe(false);
  });
});

describe("SiteShell", () => {
  beforeEach(() => {
    pathname.value = "/";
  });

  it("shows the navbar and footer on public pages", () => {
    render(
      <SiteShell>
        <p>content</p>
      </SiteShell>,
    );

    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "App" })).not.toBeInTheDocument();
    expect(screen.getByText("content")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByText("content").closest("#main-content")).not.toBeNull();
  });

  it("shows the sidebar and no footer on app pages", () => {
    pathname.value = "/dashboard";
    render(
      <SiteShell>
        <p>content</p>
      </SiteShell>,
    );

    expect(screen.getByRole("navigation", { name: "App" })).toBeInTheDocument();
    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
    expect(screen.getByText("content")).toBeInTheDocument();
  });
});
