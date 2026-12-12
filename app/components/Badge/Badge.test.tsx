// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import Icon from "../Icon/Icon";
import Badge from "./Badge";

describe("Badge", () => {
  it("affiche ses enfants dans un span neutre par défaut", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Badge ref={ref}><strong>Brouillon</strong></Badge>);

    expect(ref.current?.tagName).toBe("SPAN");
    expect(ref.current).toHaveAttribute("data-variant", "neutral");
    expect(ref.current).toContainElement(screen.getByText("Brouillon", { selector: "strong" }));
  });

  it.each(["neutral", "success", "warning", "danger", "accent"] as const)("accepte la variante %s", (variant) => {
    render(<Badge variant={variant}>État</Badge>);

    expect(screen.getByText("État")).toHaveAttribute("data-variant", variant);
  });

  it("compose le statut textuel avec un véritable Icon décoratif", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Badge ref={ref} variant="success"><Icon name="check" size={16} /> Confirmé</Badge>);

    expect(within(ref.current!).getByText("Confirmé")).toBeVisible();
    expect(ref.current?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("reste informatif et hors du parcours clavier par défaut", async () => {
    const user = userEvent.setup();
    render(<><Badge>Confirmé</Badge><button>Continuer</button></>);
    const badge = screen.getByText("Confirmé");

    expect(badge).not.toHaveAttribute("role");
    expect(badge).not.toHaveAttribute("tabindex");
    await user.tab();
    expect(screen.getByRole("button", { name: "Continuer" })).toHaveFocus();
  });

  it("transmet les attributs natifs, ARIA, la référence et les classes personnalisées", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} id="etat" title="État du dossier" aria-live="polite" aria-label="Confirmé" className="consumer-class">
        Confirmé
      </Badge>,
    );
    const badge = screen.getByText("Confirmé");

    expect(ref.current).toBe(badge);
    expect(badge).toHaveAttribute("id", "etat");
    expect(badge).toHaveAttribute("title", "État du dossier");
    expect(badge).toHaveAttribute("aria-live", "polite");
    expect(badge).toHaveAttribute("aria-label", "Confirmé");
    expect(badge).toHaveClass("consumer-class");
  });
});
