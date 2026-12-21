/**
 * Theme handling: "light", "dark", or "system" (follow the device).
 * The choice is saved in localStorage under "theme". "system" removes the key.
 * The class on <html> is applied before first paint by themeInitScript.
 */
export type Theme = "light" | "dark" | "system";

export const THEME_KEY = "theme";

const listeners = new Set<() => void>();

export function readTheme(): Theme {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function prefersDark(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function applyTheme(theme: Theme): void {
  const dark = theme === "dark" || (theme === "system" && prefersDark());
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

export function setTheme(theme: Theme): void {
  try {
    if (theme === "system") window.localStorage.removeItem(THEME_KEY);
    else window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
  applyTheme(theme);
  listeners.forEach((notify) => notify());
}

/** For useSyncExternalStore. Also reacts to the device theme and other tabs. */
export function subscribeTheme(onChange: () => void): () => void {
  listeners.add(onChange);

  const media =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
  const onDeviceChange = () => {
    if (readTheme() === "system") applyTheme("system");
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === null) {
      applyTheme(readTheme());
      onChange();
    }
  };

  // Safari before 14 only has the older addListener/removeListener pair.
  if (media?.addEventListener) media.addEventListener("change", onDeviceChange);
  else media?.addListener?.(onDeviceChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    if (media?.removeEventListener) media.removeEventListener("change", onDeviceChange);
    else media?.removeListener?.(onDeviceChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Runs in <head> before the page paints, so there is no flash of the wrong theme. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(d)r.classList.add("dark");r.style.colorScheme=d?"dark":"light"}catch(e){}})();`;
