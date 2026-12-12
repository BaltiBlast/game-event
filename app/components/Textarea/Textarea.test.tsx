// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import Textarea from "./Textarea";

function ControlledTextarea() {
  const [value, setValue] = useState("Initial");

  return <Textarea label="Champ contrôlé" value={value} onChange={(event) => setValue(event.target.value)} />;
}

describe("Textarea", () => {
  it("associe chaque label à un identifiant généré distinct et stable", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<><Textarea label="Nom" /><Textarea label="Pseudo" /></>);
    const name = screen.getByRole("textbox", { name: "Nom" });
    const nickname = screen.getByRole("textbox", { name: "Pseudo" });
    const originalId = name.id;
    expect(originalId).toBeTruthy();
    expect(nickname.id).not.toBe(originalId);
    expect(name).toHaveAttribute("rows", "4");

    await user.click(screen.getByText("Nom", { selector: "label" }));
    expect(name).toHaveFocus();
    rerender(<><Textarea label="Nom" description="Selon ton profil." /><Textarea label="Pseudo" /></>);
    expect(screen.getByRole("textbox", { name: "Nom" })).toHaveAttribute("id", originalId);
  });

  it("transmet les attributs natifs, la référence et les classes au champ", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <Textarea
        ref={ref}
        id="message"
        label="Message"
        rows={6}
        cols={30}
        maxLength={120}
        minLength={5}
        name="message"
        placeholder="Saisis ton récit"
        defaultValue="Premier message"
        autoComplete="off"
        required
        className="consumer-class"
      />,
    );
    const field = screen.getByRole("textbox", { name: "Message" });
    expect(ref.current).toBe(field);
    expect(field).toHaveAttribute("id", "message");
    expect(field).toHaveAttribute("rows", "6");
    expect(field).toHaveAttribute("cols", "30");
    expect(field).toHaveAttribute("maxlength", "120");
    expect(field).toHaveAttribute("minlength", "5");
    expect(field).toHaveAttribute("name", "message");
    expect(field).toHaveAttribute("placeholder", "Saisis ton récit");
    expect(field).toHaveAttribute("autocomplete", "off");
    expect(field).toHaveValue("Premier message");
    expect(field).toBeRequired();
    expect(field).toHaveClass("consumer-class");
  });

  it("laisse le DOM gérer la saisie multiligne non contrôlée et transmet onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Textarea label="Nom" defaultValue="Guilde" onChange={onChange} />);
    const field = screen.getByRole("textbox", { name: "Nom" });

    await user.tab();
    expect(field).toHaveFocus();
    await user.keyboard("{End}{Enter}Verte");

    expect(field).toHaveValue("Guilde\nVerte");
    expect(onChange).toHaveBeenCalled();
  });

  it("reflète la valeur fournie par le parent en mode contrôlé", async () => {
    const user = userEvent.setup();
    render(<ControlledTextarea />);
    const field = screen.getByRole("textbox", { name: "Champ contrôlé" });
    expect(field).toHaveValue("Initial");

    await user.clear(field);
    await user.type(field, "Nouveau{Enter}Deuxième ligne");

    expect(field).toHaveValue("Nouveau\nDeuxième ligne");
  });

  it("respecte les états natifs disabled et readOnly", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Textarea label="Désactivé" defaultValue="Bloqué" disabled onChange={onChange} />
        <Textarea label="Lecture seule" defaultValue="Fixe" readOnly onChange={onChange} />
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
        <Textarea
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
    render(<Textarea label="Phrase" aria-invalid="spelling" aria-required="true" />);

    const field = screen.getByRole("textbox", { name: "Phrase" });
    expect(field).toHaveAttribute("aria-invalid", "spelling");
    expect(field).toHaveAttribute("aria-required", "true");
    expect(field).not.toHaveAttribute("aria-describedby");
  });
});
