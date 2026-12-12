export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export const themeStorageKey = "gameevent.theme-preference";
export const systemThemeQuery = "(prefers-color-scheme: dark)";

// Keep this function self-contained. It also runs inline in the initial HTML.
export function readInitialTheme(
  storageKey: string,
  mediaQuery: string,
): { preference: ThemePreference; resolvedTheme: ResolvedTheme } {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(storageKey);
  } catch {
    // The browser can block storage even when the API is present.
  }

  if (stored === "dark" || stored === "light") {
    return { preference: stored, resolvedTheme: stored };
  }

  if (stored === "system") {
    const prefersDark = window.matchMedia?.(mediaQuery).matches ?? true;
    return { preference: "system", resolvedTheme: prefersDark ? "dark" : "light" };
  }

  return { preference: "dark", resolvedTheme: "dark" };
}

export const themeInitScript = `document.documentElement.dataset.theme = (${readInitialTheme.toString()})(${JSON.stringify(themeStorageKey)}, ${JSON.stringify(systemThemeQuery)}).resolvedTheme;`;
