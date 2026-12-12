import FormField, { formControlClassName } from "../FormField/FormField";
import { useFormField } from "../FormField/useFormField";
import type { TextareaProps } from "./Textarea.types";

export default function Textarea(props: TextareaProps) {
  const {
    label,
    description,
    error,
    id,
    rows = 4,
    className,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...textareaProps
  } = props;

  const { controlProps, messages } = useFormField({
    id,
    description,
    error,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
  });

  return (
    <FormField controlId={controlProps.id} label={label} messages={messages}>
      <textarea
        {...textareaProps}
        {...controlProps}
        rows={rows}
        className={[formControlClassName, "resize-y overflow-auto px-3 placeholder:text-ui-text-muted", className].filter(Boolean).join(" ")}
      />
    </FormField>
  );
}
