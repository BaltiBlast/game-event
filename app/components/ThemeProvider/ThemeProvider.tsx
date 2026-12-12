"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import {
  readInitialTheme,
  systemThemeQuery,
  themeStorageKey,
  type ResolvedTheme,
  type ThemePreference,
} from "./theme";

type ThemeState = {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
};

type ThemeContextValue = ThemeState & {
  setPreference: (preference: ThemePreference) => void;
};

type ThemeProviderProps = { children: ReactNode };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export default function ThemeProvider(props: ThemeProviderProps) {
  const { children } = props;
  const [theme, setTheme] = useState<ThemeState>({
    preference: "dark",
    resolvedTheme: "dark",
  });

  useEffect(() => {
    const initialTheme = readInitialTheme(themeStorageKey, systemThemeQuery);
    document.documentElement.dataset.theme = initialTheme.resolvedTheme;
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme.preference !== "system") return;

    const media = window.matchMedia?.(systemThemeQuery);
    if (!media) return;

    function syncSystemTheme({ matches }: Pick<MediaQueryList, "matches">) {
      const resolvedTheme = matches ? "dark" : "light";
      document.documentElement.dataset.theme = resolvedTheme;
      setTheme({ preference: "system", resolvedTheme });
    }

    media.addEventListener("change", syncSystemTheme);
    syncSystemTheme(media);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, [theme.preference]);

  function setPreference(preference: ThemePreference) {
    let resolvedTheme: ResolvedTheme;
    if (preference === "system") {
      const prefersDark = window.matchMedia?.(systemThemeQuery).matches ?? true;
      resolvedTheme = prefersDark ? "dark" : "light";
    } else {
      resolvedTheme = preference;
    }

    document.documentElement.dataset.theme = resolvedTheme;
    setTheme({ preference, resolvedTheme });

    try {
      window.localStorage.setItem(themeStorageKey, preference);
    } catch {
      // The selection still applies for the current page session.
    }
  }

  return (
    <ThemeContext.Provider value={{ ...theme, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }
  return theme;
}
