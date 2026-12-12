// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import Button from "./Button";

describe("Button", () => {
  it("affiche ses enfants dans un bouton natif de variante primaire et de type button", () => {
    render(<Button><strong>Commencer</strong></Button>);

    const button = screen.getByRole("button", { name: "Commencer" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toContainElement(screen.getByText("Commencer", { selector: "strong" }));
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("type", "button");
  });

  it.each(["primary", "secondary"] as const)("accepte la variante %s", (variant) => {
    render(<Button variant={variant}>Action</Button>);

    expect(screen.getByRole("button", { name: "Action" })).toHaveAttribute("data-variant", variant);
  });

  it("respecte le type submit demandé dans un formulaire", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    render(
      <form onSubmit={(event) => onSubmit(event.nativeEvent)}>
        <Button>Vérifier</Button>
        <Button type="submit">Enregistrer</Button>
      </form>,
    );

    await user.click(screen.getByRole("button", { name: "Vérifier" }));
    expect(onSubmit).not.toHaveBeenCalled();

    const submit = screen.getByRole("button", { name: "Enregistrer" });
    expect(submit).toHaveAttribute("type", "submit");
    await user.click(submit);
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("transmet le clic au gestionnaire", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Action</Button>);

    await user.click(screen.getByRole("button", { name: "Action" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("empêche le clic et le focus clavier lorsque le bouton est désactivé", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <Button disabled onClick={onClick}>Indisponible</Button>
        <Button>Suivant</Button>
      </>,
    );
    const disabled = screen.getByRole("button", { name: "Indisponible" });
    expect(disabled).toBeDisabled();

    await user.click(disabled);
    await user.tab();

    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Suivant" })).toHaveFocus();
  });

  it("s’active avec Entrée et Espace après une navigation au clavier", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Action</Button>);

    await user.tab();
    expect(screen.getByRole("button", { name: "Action" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("transmet la référence, les attributs natifs, ARIA et la classe du consommateur", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <p id="aide">Action disponible hors ligne.</p>
        <Button
          ref={ref}
          id="action"
          name="choix"
          value="local"
          aria-label="Lancer"
          aria-describedby="aide"
          className="consumer-class"
        >
          Démarrer
        </Button>
      </>,
    );

    const button = screen.getByRole("button", { name: "Lancer" });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute("id", "action");
    expect(button).toHaveAttribute("name", "choix");
    expect(button).toHaveValue("local");
    expect(button).toHaveAccessibleDescription("Action disponible hors ligne.");
    expect(button).toHaveClass("consumer-class");
  });
});
