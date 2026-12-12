// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import ProgressBar from "./ProgressBar";

describe("ProgressBar", () => {
  it("affiche le libellé et expose une progression native nommée, avec un maximum de 100", () => {
    render(<ProgressBar label="Étapes terminées" value={25} />);

    const progress = screen.getByRole("progressbar", { name: "Étapes terminées" });
    expect(screen.getByText("Étapes terminées")).toBeVisible();
    expect(progress.tagName).toBe("PROGRESS");
    expect(progress).toHaveAttribute("value", "25");
    expect(progress).toHaveAttribute("max", "100");
    expect(progress.parentElement).toHaveAttribute("data-variant", "primary");
    expect(screen.queryByText("25 %")).not.toBeInTheDocument();
  });

  it("calcule le pourcentage à partir du maximum personnalisé", () => {
    render(<ProgressBar label="Participants prêts" value={18} max={25} showValue />);

    const progress = screen.getByRole("progressbar", { name: "Participants prêts" });
    expect(progress).toHaveAttribute("value", "18");
    expect(progress).toHaveAttribute("max", "25");
    expect(screen.getByText("72 %")).toBeVisible();
    expect(screen.getByText("72 %")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByRole("progressbar")).toHaveLength(1);
  });

  it("conserve la valeur décimale et arrondit le pourcentage visible", () => {
    render(<ProgressBar label="Exploration" value={2.25} max={6} showValue />);

    expect(screen.getByRole("progressbar", { name: "Exploration" })).toHaveAttribute("value", "2.25");
    expect(screen.getByText("38 %")).toBeVisible();
  });

  it.each(["primary", "success"] as const)("préserve la variante %s même à 100 %%", (variant) => {
    render(<ProgressBar label="Étapes" value={100} variant={variant} showValue />);

    expect(screen.getByRole("progressbar", { name: "Étapes" }).parentElement).toHaveAttribute("data-variant", variant);
    expect(screen.getByText("100 %")).toBeVisible();
  });

  it.each([
    { value: -10, max: 25, effectiveValue: "0", effectiveMax: "25", percentage: "0 %" },
    { value: 30, max: 25, effectiveValue: "25", effectiveMax: "25", percentage: "100 %" },
    { value: 20, max: 0, effectiveValue: "20", effectiveMax: "100", percentage: "20 %" },
    { value: 20, max: -1, effectiveValue: "20", effectiveMax: "100", percentage: "20 %" },
    { value: 20, max: NaN, effectiveValue: "20", effectiveMax: "100", percentage: "20 %" },
    { value: 20, max: Infinity, effectiveValue: "20", effectiveMax: "100", percentage: "20 %" },
    { value: NaN, max: 25, effectiveValue: "0", effectiveMax: "25", percentage: "0 %" },
    { value: Infinity, max: 25, effectiveValue: "0", effectiveMax: "25", percentage: "0 %" },
    { value: -Infinity, max: 25, effectiveValue: "0", effectiveMax: "25", percentage: "0 %" },
  ])("normalise value=$value et max=$max", ({ value, max, effectiveValue, effectiveMax, percentage }) => {
    render(<ProgressBar label="Avancement" value={value} max={max} showValue />);

    const progress = screen.getByRole("progressbar", { name: "Avancement" });
    expect(progress).toHaveAttribute("value", effectiveValue);
    expect(progress).toHaveAttribute("max", effectiveMax);
    expect(screen.getByText(percentage)).toBeVisible();
  });

  it("transmet les attributs natifs, ARIA, la référence et les classes personnalisées", () => {
    const ref = createRef<HTMLProgressElement>();
    render(
      <>
        <p id="aide">Étapes du parcours.</p>
        <ProgressBar
          ref={ref}
          id="avancement"
          title="Parcours"
          aria-describedby="aide"
          value={10}
          label="Avancement"
          className="consumer-class"
        />
      </>,
    );
    const progress = screen.getByRole("progressbar", { name: "Avancement" });

    expect(ref.current).toBe(progress);
    expect(progress).toHaveAttribute("id", "avancement");
    expect(progress).toHaveAttribute("title", "Parcours");
    expect(progress).toHaveAccessibleDescription("Étapes du parcours.");
    expect(progress.parentElement).toHaveClass("consumer-class");
  });

  it("reste hors du parcours clavier par défaut", async () => {
    const user = userEvent.setup();
    render(<><ProgressBar label="Avancement" value={10} /><button>Continuer</button></>);

    await user.tab();

    expect(screen.getByRole("button", { name: "Continuer" })).toHaveFocus();
  });
});
