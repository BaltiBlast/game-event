import FormField, { formControlClassName } from "../FormField/FormField";
import { useFormField } from "../FormField/useFormField";
import type { InputProps } from "./Input.types";

export default function Input(props: InputProps) {
  const {
    label,
    description,
    error,
    id,
    type = "text",
    className,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...inputProps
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
      <input
        {...inputProps}
        {...controlProps}
        type={type}
        className={[formControlClassName, "px-3 placeholder:text-ui-text-muted", className].filter(Boolean).join(" ")}
      />
    </FormField>
  );
}
