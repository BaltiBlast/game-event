// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import Card from "./Card";

describe("Card", () => {
  it("affiche son contenu libre", () => {
    render(
      <Card>
        <h2>Préparer l’aventure</h2>
        <p>Les joueurs sont prêts.</p>
      </Card>,
    );

    expect(screen.getByRole("heading", { name: "Préparer l’aventure" })).toBeVisible();
    expect(screen.getByText("Les joueurs sont prêts.")).toBeVisible();
  });

  it("applique la variante default par défaut et reste un conteneur passif", () => {
    render(<Card data-testid="card">Contenu</Card>);

    const card = screen.getByTestId("card");
    expect(card.tagName).toBe("DIV");
    expect(card).toHaveAttribute("data-variant", "default");
    expect(card).not.toHaveAttribute("tabindex");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it.each(["default", "raised", "highlighted"] as const)("accepte la variante %s", (variant) => {
    render(<Card variant={variant} role="region" aria-label="Aperçu">Contenu</Card>);

    expect(screen.getByRole("region", { name: "Aperçu" })).toHaveAttribute("data-variant", variant);
  });

  it("transmet les attributs natifs, ARIA, la référence et les classes personnalisées", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Card ref={ref} id="aperçu" title="Détails" role="region" aria-label="Carte" className="consumer-class">
        Contenu
      </Card>,
    );

    const card = screen.getByRole("region", { name: "Carte" });
    expect(ref.current).toBe(card);
    expect(card).toHaveAttribute("id", "aperçu");
    expect(card).toHaveAttribute("title", "Détails");
    expect(card).toHaveClass("consumer-class");
  });
});
