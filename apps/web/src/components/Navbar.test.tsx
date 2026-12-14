import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Navbar } from "./Navbar";

const pathname = vi.hoisted(() => ({ value: "/about" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.value }));

type ObserverCallback = (entries: { target: Element; isIntersecting: boolean }[]) => void;
let trigger: ObserverCallback = () => {};

beforeEach(() => {
  pathname.value = "/about";
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: ObserverCallback) {
        trigger = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("Navbar", () => {
  it("links to the home sections, the app and the home page", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "How it works" })).toHaveAttribute(
      "href",
      "/#how-it-works",
    );
    expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute("href", "/#faq");
    expect(screen.getByRole("link", { name: "Open app" })).toHaveAttribute(
      "href",
      "/analyze",
    );
    expect(screen.getByRole("link", { name: "super-prompt home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("marks the current page", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("has the theme switch", () => {
    render(<Navbar />);
    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
  });

  it("highlights the section you are reading on the home page", () => {
    pathname.value = "/";
    const section = document.createElement("section");
    section.id = "why";
    document.body.appendChild(section);
    render(<Navbar />);

    act(() => trigger([{ target: section, isIntersecting: true }]));

    expect(screen.getByRole("link", { name: "Why it matters" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "FAQ" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("opens the phone menu and closes it with Escape", () => {
    render(<Navbar />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(document.getElementById("mobile-menu")).not.toBeNull();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });

  it("closes the phone menu after choosing a link", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const menu = document.getElementById("mobile-menu") as HTMLElement;
    fireEvent.click(menu.querySelector('a[href="/#faq"]') as HTMLElement);

    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });
});
