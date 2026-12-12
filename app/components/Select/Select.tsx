import FormField, { formControlClassName } from "../FormField/FormField";
import { useFormField } from "../FormField/useFormField";
import Icon from "../Icon/Icon";
import styles from "./Select.module.css";
import type { SelectProps } from "./Select.types";

export default function Select(props: SelectProps) {
  const {
    label,
    description,
    error,
    id,
    children,
    className,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...selectProps
  } = props;

  const { controlProps, messages } = useFormField({
    id,
    description,
    error,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
  });

  return (
    <FormField controlId={controlProps.id} label={label} messages={messages} frameClassName={styles.frame}>
      <select
        {...selectProps}
        {...controlProps}
        multiple={false}
        size={undefined}
        className={[formControlClassName, styles.control, "ps-3 pe-10 text-ellipsis", className].filter(Boolean).join(" ")}
      >
        {children}
      </select>
      <Icon
        name="arrow-down"
        size={16}
        className={`${styles.arrow} pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-ui-text-muted`}
      />
    </FormField>
  );
}
