import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-theme";
const THEMES = ["dusk", "dawn"];

export const ThemeContext = createContext(null);

// Storage can throw (private windows, blocked cookies), so every access is wrapped.
function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(stored) ? stored : "dusk";
  } catch {
    return "dusk";
  }
}

export function ThemeProvider({ children }) {
  // useState reads the saved choice once, on first render, so a refresh keeps it.
  const [theme, setTheme] = useState(readStoredTheme);

  // Whenever the theme changes: tag <html> (the CSS color tokens follow it) and save it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dusk" ? "#120826" : "#f6efff");
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore: the theme still works for this visit */
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, toggle: () => setTheme((current) => (current === "dusk" ? "dawn" : "dusk")) }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
