// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";

import DesignSystemPage from "./page";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("404");
  }),
}));

describe("/design-system", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("présente les composants et la palette en développement", () => {
    vi.stubEnv("NODE_ENV", "development");
    render(<DesignSystemPage />);

    for (const name of ["Button", "Card", "Badge", "ProgressBar", "Input", "Textarea", "Checkbox", "Select", "Icon", "Palette"]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  it("renvoie une page introuvable en production", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(DesignSystemPage).toThrow("404");
    expect(notFound).toHaveBeenCalledOnce();
  });
});
