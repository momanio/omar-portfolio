import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
const storageKey = "portfolio-theme";
const systemQuery = "(prefers-color-scheme: dark)";

function setPreference(theme: string | null) {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  else delete root.dataset.theme;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((color) => {
    const mode = color.dataset.theme;
    color.media = root.dataset.theme ? (root.dataset.theme === mode ? "all" : "not all") : `(prefers-color-scheme: ${mode})`;
  });
}

function currentTheme(): Theme {
  const saved = document.documentElement.dataset.theme;
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia(systemQuery).matches ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const system = window.matchMedia(systemQuery);
    const refresh = () => setTheme(currentTheme());
    const syncTab = (event?: StorageEvent) => {
      if (event?.key && event.key !== storageKey) return;
      try {
        const storage = window.localStorage;
        if (event && event.storageArea !== storage) return;
        setPreference(storage.getItem(storageKey));
      } catch { /* The current tab can still switch themes without storage. */ }
      refresh();
    };
    syncTab();
    system.addEventListener("change", refresh);
    window.addEventListener("storage", syncTab);
    return () => {
      system.removeEventListener("change", refresh);
      window.removeEventListener("storage", syncTab);
    };
  }, []);

  function toggleTheme() {
    const next = currentTheme() === "light" ? "dark" : "light";
    setPreference(next);
    setTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch { /* Keep this tab's choice when browser storage is unavailable. */ }
  }

  return { theme, toggleTheme };
}
