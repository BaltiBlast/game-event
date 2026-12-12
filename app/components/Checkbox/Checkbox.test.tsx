// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import Checkbox from "./Checkbox";

function ControlledCheckbox() {
  const [checked, setChecked] = useState(false);

  return <Checkbox label="Option contrôlée" checked={checked} onChange={(event) => setChecked(event.target.checked)} />;
}

describe("Checkbox", () => {
  it("rend un contrôle natif avec un label et un identifiant généré stable", () => {
    const { rerender } = render(<><Checkbox label="Rappel" /><Checkbox label="Invitation" /></>);
    const reminder = screen.getByRole("checkbox", { name: "Rappel" });
    const invitation = screen.getByRole("checkbox", { name: "Invitation" });
    const originalId = reminder.id;
    expect(reminder.tagName).toBe("INPUT");
    expect(reminder).toHaveAttribute("type", "checkbox");
    expect(originalId).toBeTruthy();
    expect(invitation.id).not.toBe(originalId);

    rerender(<><Checkbox label="Rappel" description="Avant le départ." /><Checkbox label="Invitation" /></>);
    expect(screen.getByRole("checkbox", { name: "Rappel" })).toHaveAttribute("id", originalId);
  });

  it("coche et décoche une option non contrôlée en cliquant sur son label", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Checkbox label="Recevoir un rappel" onChange={onChange} />);
    const checkbox = screen.getByRole("checkbox", { name: "Recevoir un rappel" });
    expect(checkbox).not.toBeChecked();

    await user.click(screen.getByText("Recevoir un rappel"));
    expect(checkbox).toBeChecked();
    await user.click(screen.getByText("Recevoir un rappel"));
    expect(checkbox).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("respecte defaultChecked et se décoche avec Espace au clavier", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Disponible" defaultChecked />);
    const checkbox = screen.getByRole("checkbox", { name: "Disponible" });
    expect(checkbox).toBeChecked();

    await user.tab();
    expect(checkbox).toHaveFocus();
    await user.keyboard(" ");

    expect(checkbox).not.toBeChecked();
  });

  it("reflète l’état contrôlé fourni par le parent", async () => {
    const user = userEvent.setup();
    render(<ControlledCheckbox />);
    const checkbox = screen.getByRole("checkbox", { name: "Option contrôlée" });

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("préserve les deux états désactivés et les exclut du parcours clavier", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Checkbox label="Inactive" disabled onChange={onChange} />
        <Checkbox label="Verrouillée" disabled defaultChecked onChange={onChange} />
        <Checkbox label="Disponible" />
      </>,
    );
    const inactive = screen.getByRole("checkbox", { name: "Inactive" });
    const locked = screen.getByRole("checkbox", { name: "Verrouillée" });

    await user.click(screen.getByText("Inactive"));
    await user.click(screen.getByText("Verrouillée"));
    await user.tab();

    expect(inactive).toBeDisabled();
    expect(inactive).not.toBeChecked();
    expect(locked).toBeDisabled();
    expect(locked).toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("checkbox", { name: "Disponible" })).toHaveFocus();
  });

  it("soumet uniquement les cases sélectionnées et disponibles dans le formulaire", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <form onSubmit={(event) => {
        event.preventDefault();
        onSubmit([...new FormData(event.currentTarget).entries()]);
      }}>
        <Checkbox label="Rappel" name="options" value="rappel" />
        <Checkbox label="Invitation" name="options" value="invitation" />
        <Checkbox label="Archives" name="options" value="archives" defaultChecked disabled />
        <button type="submit">Envoyer</button>
      </form>,
    );

    await user.click(screen.getByRole("checkbox", { name: "Rappel" }));
    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(onSubmit).toHaveBeenCalledWith([["options", "rappel"]]);
  });

  it("associe l’aide, l’erreur et les références ARIA de l’appelant", () => {
    render(
      <>
        <p id="aide-externe">Information externe.</p>
        <Checkbox
          label="Confirmer"
          description="Cette option est obligatoire."
          error="Confirme ton choix."
          aria-describedby="aide-externe"
          aria-invalid={false}
        />
      </>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Confirmer" });
    expect(screen.getByText("Cette option est obligatoire.")).toBeVisible();
    expect(screen.getByText("Confirme ton choix.")).toBeVisible();
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(checkbox).toHaveAccessibleDescription(
      "Information externe. Cette option est obligatoire. Confirme ton choix.",
    );
  });

  it("transmet les attributs natifs, ARIA, la référence et les classes", () => {
    const ref = createRef<HTMLInputElement>();
    const nativeProps = { type: "radio", name: "consent", value: "yes", required: true };
    render(
      <Checkbox
        {...nativeProps}
        ref={ref}
        id="consent"
        label="Consentement"
        aria-invalid="true"
        className="consumer-class"
      />,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Consentement" });
    expect(ref.current).toBe(checkbox);
    expect(checkbox).toHaveAttribute("id", "consent");
    expect(checkbox).toHaveAttribute("type", "checkbox");
    expect(checkbox).toHaveAttribute("name", "consent");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(checkbox).toHaveAttribute("value", "yes");
    expect(checkbox).toBeRequired();
    expect(checkbox).toHaveClass("consumer-class");
  });
});
