// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import Input from "./Input";

function ControlledInput() {
  const [value, setValue] = useState("Initial");

  return <Input label="Champ contrôlé" value={value} onChange={(event) => setValue(event.target.value)} />;
}

describe("Input", () => {
  it("associe chaque label à un identifiant généré distinct et stable", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<><Input label="Nom" /><Input label="Pseudo" /></>);
    const name = screen.getByRole("textbox", { name: "Nom" });
    const nickname = screen.getByRole("textbox", { name: "Pseudo" });
    const originalId = name.id;
    expect(originalId).toBeTruthy();
    expect(nickname.id).not.toBe(originalId);
    expect(name).toHaveAttribute("type", "text");

    await user.click(screen.getByText("Nom", { selector: "label" }));
    expect(name).toHaveFocus();
    rerender(<><Input label="Nom" description="Selon ton profil." /><Input label="Pseudo" /></>);
    expect(screen.getByRole("textbox", { name: "Nom" })).toHaveAttribute("id", originalId);
  });

  it("transmet les attributs natifs, la référence et les classes au champ", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <Input
        ref={ref}
        id="contact"
        label="Adresse e-mail"
        type="email"
        name="email"
        placeholder="nom@gameevent.test"
        defaultValue="test@gameevent.test"
        autoComplete="email"
        required
        className="consumer-class"
      />,
    );
    const field = screen.getByRole("textbox", { name: "Adresse e-mail" });
    expect(ref.current).toBe(field);
    expect(field).toHaveAttribute("id", "contact");
    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("name", "email");
    expect(field).toHaveAttribute("placeholder", "nom@gameevent.test");
    expect(field).toHaveAttribute("autocomplete", "email");
    expect(field).toHaveValue("test@gameevent.test");
    expect(field).toBeRequired();
    expect(field).toHaveClass("consumer-class");
  });

  it("laisse le DOM gérer la saisie non contrôlée et transmet onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Input label="Nom" defaultValue="Guilde" onChange={onChange} />);
    const field = screen.getByRole("textbox", { name: "Nom" });

    await user.tab();
    expect(field).toHaveFocus();
    await user.type(field, " verte");

    expect(field).toHaveValue("Guilde verte");
    expect(onChange).toHaveBeenCalled();
  });

  it("reflète la valeur fournie par le parent en mode contrôlé", async () => {
    const user = userEvent.setup();
    render(<ControlledInput />);
    const field = screen.getByRole("textbox", { name: "Champ contrôlé" });
    expect(field).toHaveValue("Initial");

    await user.clear(field);
    await user.type(field, "Nouveau");

    expect(field).toHaveValue("Nouveau");
  });

  it("respecte les états natifs disabled et readOnly", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Input label="Désactivé" defaultValue="Bloqué" disabled onChange={onChange} />
        <Input label="Lecture seule" defaultValue="Fixe" readOnly onChange={onChange} />
      </>,
    );
    const disabled = screen.getByRole("textbox", { name: "Désactivé" });
    const readOnly = screen.getByRole("textbox", { name: "Lecture seule" });
    expect(disabled).toBeDisabled();
    expect(readOnly).toHaveAttribute("readonly");

    await user.tab();
    expect(readOnly).toHaveFocus();
    await user.keyboard("abc");

    expect(disabled).toHaveValue("Bloqué");
    expect(readOnly).toHaveValue("Fixe");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("affiche l’aide et l’erreur tout en conservant les références ARIA de l’appelant", () => {
    render(
      <>
        <p id="aide-externe">Information externe.</p>
        <Input
          id="code"
          label="Code"
          description="Utilise le code reçu."
          error="Le code doit contenir 6 caractères."
          aria-describedby="aide-externe"
          aria-invalid={false}
        />
      </>,
    );
    const field = screen.getByRole("textbox", { name: "Code" });
    expect(screen.getByText("Utilise le code reçu.")).toBeVisible();
    expect(screen.getByText("Le code doit contenir 6 caractères.")).toBeVisible();
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(
      "Information externe. Utilise le code reçu. Le code doit contenir 6 caractères.",
    );
  });

  it("préserve aria-invalid et les autres attributs ARIA fournis sans message d’erreur", () => {
    render(<Input label="Phrase" aria-invalid="spelling" aria-required="true" />);

    const field = screen.getByRole("textbox", { name: "Phrase" });
    expect(field).toHaveAttribute("aria-invalid", "spelling");
    expect(field).toHaveAttribute("aria-required", "true");
    expect(field).not.toHaveAttribute("aria-describedby");
  });
});
