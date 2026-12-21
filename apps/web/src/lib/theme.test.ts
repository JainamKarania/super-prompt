import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { applyTheme, readTheme, setTheme, themeInitScript } from "./theme";

function mockSystemDark(dark: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: dark,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
}

describe("theme", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "";
    mockSystemDark(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("defaults to system when nothing is saved", () => {
    expect(readTheme()).toBe("system");
  });

  it("saves and applies an explicit choice", () => {
    setTheme("dark");

    expect(readTheme()).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe("dark");

    setTheme("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.style.colorScheme).toBe("light");
  });

  it("follows the device when set to system, and forgets the saved choice", () => {
    setTheme("dark");
    mockSystemDark(true);

    setTheme("system");

    expect(window.localStorage.getItem("theme")).toBeNull();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("applies light for system when the device is light", () => {
    applyTheme("system");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("ignores unknown saved values", () => {
    window.localStorage.setItem("theme", "purple");
    expect(readTheme()).toBe("system");
  });

  it("has an init script that reads the same storage key", () => {
    expect(themeInitScript).toContain('localStorage.getItem("theme")');
    expect(() => new Function(themeInitScript)).not.toThrow();
  });
});

describe("old browsers", () => {
  it("still follows the device theme when matchMedia only has addListener", async () => {
    const addListener = vi.fn();
    const removeListener = vi.fn();
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({ matches: false, addListener, removeListener }),
    );
    const { subscribeTheme } = await import("./theme");

    const stop = subscribeTheme(() => {});
    expect(addListener).toHaveBeenCalledTimes(1);
    stop();
    expect(removeListener).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });
});
