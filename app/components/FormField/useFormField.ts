import { useId } from "react";

import type { FormFieldAttributes } from "./FormField.types";

export function useFormField(attributes: FormFieldAttributes) {
  const { id, description, error, "aria-describedby": describedBy, "aria-invalid": ariaInvalid } = attributes;
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const descriptionId = description ? `${controlId}-description` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const descriptionIds = [describedBy, descriptionId, errorId].filter(Boolean).join(" ");

  return {
    controlProps: {
      id: controlId,
      "aria-describedby": descriptionIds || undefined,
      "aria-invalid": error ? true : ariaInvalid,
    },
    messages: { description, error, descriptionId, errorId },
  };
}
