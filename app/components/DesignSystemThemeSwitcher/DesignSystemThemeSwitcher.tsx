"use client";

import { useTheme } from "../ThemeProvider/ThemeProvider";

const themes = [
  { value: "dark", label: "Sombre" },
  { value: "light", label: "Clair" },
  { value: "system", label: "Système" },
] as const;

export default function DesignSystemThemeSwitcher() {
  const { preference, setPreference } = useTheme();

  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="mb-2 text-(length:--type-size-small) text-ui-text-muted">Thème de prévisualisation</legend>
      {themes.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={preference === value}
          onClick={() => setPreference(value)}
          className="min-h-(--control-min-height) border-(length:--border-width) border-ui-border bg-ui-surface px-4 font-pixel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ui-focus aria-pressed:border-ui-primary aria-pressed:bg-ui-primary aria-pressed:text-ui-on-primary"
        >
          {label}
        </button>
      ))}
    </fieldset>
  );
}
