// @vitest-environment jsdom

import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ThemeProvider, { useTheme } from "@/app/components/ThemeProvider/ThemeProvider";
import { themeStorageKey } from "@/app/components/ThemeProvider/theme";

function ThemeControls() {
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <>
      <output aria-label="Préférence">{preference}</output>
      <output aria-label="Thème effectif">{resolvedTheme}</output>
      <button onClick={() => setPreference("dark")}>Sombre</button>
      <button onClick={() => setPreference("light")}>Clair</button>
      <button onClick={() => setPreference("system")}>Système</button>
    </>
  );
}

function renderTheme() {
  return render(<ThemeControls />, { wrapper: ThemeProvider });
}

function expectTheme(preference: string, resolvedTheme: string) {
  expect(screen.getByRole("status", { name: "Préférence" })).toHaveTextContent(preference);
  expect(screen.getByRole("status", { name: "Thème effectif" })).toHaveTextContent(resolvedTheme);
  expect(document.documentElement).toHaveAttribute("data-theme", resolvedTheme);
}

function simulateSystemTheme(matches: boolean) {
  const media = Object.assign(new EventTarget(), { matches });
  vi.stubGlobal("matchMedia", () => media);

  return (nextMatches: boolean) => {
    act(() => {
      media.matches = nextMatches;
      media.dispatchEvent(Object.assign(new Event("change"), { matches: nextMatches }));
    });
  };
}

describe("ThemeProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("applique le thème sombre sans préférence enregistrée", () => {
    renderTheme();

    expectTheme("dark", "dark");
  });

  it("lit une préférence claire enregistrée", () => {
    localStorage.setItem(themeStorageKey, "light");

    renderTheme();

    expectTheme("light", "light");
  });

  it("revient au thème sombre quand la préférence enregistrée est invalide", () => {
    localStorage.setItem(themeStorageKey, "invalid");

    renderTheme();

    expectTheme("dark", "dark");
  });

  it("applique les préférences choisies par l’utilisateur", async () => {
    const user = userEvent.setup();
    simulateSystemTheme(false);
    renderTheme();

    await user.click(screen.getByRole("button", { name: "Clair" }));
    expectTheme("light", "light");
    await user.click(screen.getByRole("button", { name: "Sombre" }));
    expectTheme("dark", "dark");
    await user.click(screen.getByRole("button", { name: "Système" }));
    expectTheme("system", "light");
  });

  it.each([
    [true, "dark"],
    [false, "light"],
  ] as const)("résout la préférence système avec prefers-dark=%s", (matches, resolvedTheme) => {
    simulateSystemTheme(matches);
    localStorage.setItem(themeStorageKey, "system");

    renderTheme();

    expectTheme("system", resolvedTheme);
  });

  it("suit le système jusqu’au choix d’une préférence explicite", async () => {
    const user = userEvent.setup();
    const changeSystemTheme = simulateSystemTheme(true);
    localStorage.setItem(themeStorageKey, "system");
    renderTheme();

    changeSystemTheme(false);
    expectTheme("system", "light");
    changeSystemTheme(true);
    expectTheme("system", "dark");

    await user.click(screen.getByRole("button", { name: "Clair" }));
    changeSystemTheme(false);
    changeSystemTheme(true);
    expectTheme("light", "light");
  });

  it("retrouve le choix enregistré au remontage du provider", async () => {
    const user = userEvent.setup();
    const { unmount } = renderTheme();

    await user.click(screen.getByRole("button", { name: "Clair" }));
    expect(localStorage.getItem(themeStorageKey)).toBe("light");
    unmount();
    document.documentElement.removeAttribute("data-theme");
    renderTheme();

    expectTheme("light", "light");
  });

  it("applique le choix pour la session quand le stockage est indisponible", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("Stockage indisponible", "SecurityError");
    });
    renderTheme();

    expectTheme("dark", "dark");
    await user.click(screen.getByRole("button", { name: "Clair" }));
    expectTheme("light", "light");
  });

  it("cesse de modifier le document après le démontage", () => {
    const changeSystemTheme = simulateSystemTheme(true);
    localStorage.setItem(themeStorageKey, "system");
    const { unmount } = renderTheme();
    expectTheme("system", "dark");

    unmount();
    changeSystemTheme(false);

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
