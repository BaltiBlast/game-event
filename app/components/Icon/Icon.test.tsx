// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Icon from "./Icon";

describe("Icon", () => {
  it("rend directement le SVG avec le viewBox d’origine et la couleur héritée", () => {
    const { container } = render(<Icon name="arrow-left" />);
    const svg = container.firstElementChild;
    expect(svg?.localName).toBe("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
    expect(svg).toHaveAttribute("fill", "currentColor");
    expect(svg?.querySelectorAll("path")).toHaveLength(2);
  });

  it("utilise 24 px par défaut", () => {
    render(<Icon name="calendar" label="Calendrier" />);
    const icon = screen.getByRole("img", { name: "Calendrier" });
    expect(icon).toHaveAttribute("width", "24");
    expect(icon).toHaveAttribute("height", "24");
  });

  it("applique une taille personnalisée aux deux dimensions", () => {
    render(<Icon name="trophy" size={48} label="Trophée" />);
    const icon = screen.getByRole("img", { name: "Trophée" });
    expect(icon).toHaveAttribute("width", "48");
    expect(icon).toHaveAttribute("height", "48");
  });

  it("transmet les classes CSS au SVG", () => {
    render(<Icon name="sun" className="text-ui-warning" label="Soleil" />);
    expect(screen.getByRole("img", { name: "Soleil" })).toHaveClass("text-ui-warning");
  });

  it.each([undefined, "  "])("masque une icône décorative avec label %s", (label) => {
    const { container } = render(<Icon name="star" label={label} />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("expose le nom d’une icône informative sans l’ajouter au parcours clavier", async () => {
    const user = userEvent.setup();
    render(<><Icon name="info-box" label="Information" /><button>Continuer</button></>);
    const icon = screen.getByRole("img", { name: "Information" });
    expect(icon).toHaveAttribute("focusable", "false");
    expect(icon).not.toHaveAttribute("aria-hidden");

    await user.tab();
    expect(screen.getByRole("button", { name: "Continuer" })).toHaveFocus();
  });
});
