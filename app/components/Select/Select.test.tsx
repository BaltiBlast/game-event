// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import Select from "./Select";

function ControlledSelect() {
  const [value, setValue] = useState("forest");

  return (
    <Select label="Parcours contrôlé" value={value} onChange={(event) => setValue(event.target.value)}>
      <option value="forest">Forêt</option>
      <option value="lake">Lac</option>
    </Select>
  );
}

describe("Select", () => {
  it("rend un select natif avec un label et un identifiant généré stable", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Select label="Parcours"><option>Forêt</option></Select>);
    const field = screen.getByRole("combobox", { name: "Parcours" });
    const id = field.id;
    expect(field.tagName).toBe("SELECT");
    expect(id).toBeTruthy();

    await user.click(screen.getByText("Parcours", { selector: "label" }));
    expect(field).toHaveFocus();
    rerender(<Select label="Parcours" description="Choisis un itinéraire."><option>Forêt</option></Select>);
    expect(screen.getByRole("combobox", { name: "Parcours" })).toHaveAttribute("id", id);
  });

  it("rend les options et groupes fournis par l’appelant", () => {
    render(
      <Select label="Destinations">
        <option value="">Choisir</option>
        <optgroup label="En forêt">
          <option value="clearing">Clairière</option>
        </optgroup>
        <optgroup label="Au village">
          <option value="market">Marché</option>
        </optgroup>
      </Select>,
    );

    expect(screen.getByRole("option", { name: "Choisir" })).toBeVisible();
    expect(within(screen.getByRole("group", { name: "En forêt" })).getByRole("option", { name: "Clairière" })).toBeVisible();
    expect(within(screen.getByRole("group", { name: "Au village" })).getByRole("option", { name: "Marché" })).toBeVisible();
  });

  it("sélectionne une option en mode non contrôlé et transmet onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select label="Parcours" defaultValue="forest" onChange={onChange}>
        <option value="forest">Forêt</option>
        <option value="lake">Lac</option>
      </Select>,
    );
    const field = screen.getByRole("combobox", { name: "Parcours" });
    expect(field).toHaveValue("forest");

    await user.tab();
    expect(field).toHaveFocus();
    await user.selectOptions(field, "lake");

    expect(field).toHaveValue("lake");
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("reflète la sélection fournie par le parent en mode contrôlé", async () => {
    const user = userEvent.setup();
    render(<ControlledSelect />);
    const field = screen.getByRole("combobox", { name: "Parcours contrôlé" });
    expect(field).toHaveValue("forest");

    await user.selectOptions(field, "lake");

    expect(field).toHaveValue("lake");
  });

  it("laisse les options désactivées indisponibles, y compris dans un groupe", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select label="Créneau" onChange={onChange}>
        <option value="morning">Matin</option>
        <option value="noon" disabled>Midi</option>
        <optgroup label="Complet" disabled>
          <option value="evening">Soir</option>
        </optgroup>
      </Select>,
    );
    const field = screen.getByRole("combobox", { name: "Créneau" });
    await user.selectOptions(field, "noon");
    await user.selectOptions(field, "evening");

    expect(field).toHaveValue("morning");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("préserve l’état désactivé et exclut le champ du parcours clavier", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <Select label="Créneau" disabled onChange={onChange}>
          <option value="morning">Matin</option>
          <option value="evening">Soir</option>
        </Select>
        <button>Suivant</button>
      </>,
    );
    const field = screen.getByRole("combobox", { name: "Créneau" });
    await user.selectOptions(field, "evening");
    await user.tab();

    expect(field).toBeDisabled();
    expect(field).toHaveValue("morning");
    expect(screen.getByRole("button", { name: "Suivant" })).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("soumet la valeur sélectionnée dans un formulaire natif", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(
      <form onSubmit={(event) => {
        event.preventDefault();
        onSubmit([...new FormData(event.currentTarget).entries()]);
      }}>
        <Select label="Parcours" name="route" required defaultValue="">
          <option value="" disabled>Choisir</option>
          <option value="lake">Lac</option>
        </Select>
        <button type="submit">Envoyer</button>
      </form>,
    );
    const field = screen.getByRole("combobox", { name: "Parcours" });
    const submit = screen.getByRole("button", { name: "Envoyer" });
    await user.click(submit);
    expect(onSubmit).not.toHaveBeenCalled();

    await user.selectOptions(field, "lake");
    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledWith([["route", "lake"]]);
  });

  it("associe l’aide, l’erreur et les références ARIA de l’appelant", () => {
    render(
      <>
        <p id="aide-externe">Information externe.</p>
        <Select label="Parcours" description="Choisis un itinéraire." error="Une option est requise." aria-describedby="aide-externe" aria-invalid={false}>
          <option>Forêt</option>
        </Select>
      </>,
    );
    const field = screen.getByRole("combobox", { name: "Parcours" });
    expect(screen.getByText("Choisis un itinéraire.")).toBeVisible();
    expect(screen.getByText("Une option est requise.")).toBeVisible();
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(
      "Information externe. Choisis un itinéraire. Une option est requise.",
    );
  });

  it("transmet les attributs natifs, ARIA, la référence et les classes en gardant la sélection simple", () => {
    const ref = createRef<HTMLSelectElement>();
    const attemptedOverrides = { multiple: true, size: 3 };
    render(
      <Select
        {...attemptedOverrides}
        ref={ref}
        id="route"
        name="route"
        required
        label="Parcours"
        aria-invalid="true"
        className="consumer-class"
      >
        <option>Forêt</option>
      </Select>,
    );
    const field = screen.getByRole("combobox", { name: "Parcours" });
    expect(ref.current).toBe(field);
    expect(field).toHaveAttribute("id", "route");
    expect(field).toHaveAttribute("name", "route");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).not.toHaveAttribute("size");
    expect(field).not.toHaveAttribute("multiple");
    expect(field).toBeRequired();
    expect(field).toHaveClass("consumer-class");
  });
});
