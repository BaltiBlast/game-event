import styles from "./FormField.module.css";
import type { FormFieldMessagesProps, FormFieldProps } from "./FormField.types";

export const formControlClassName = `${styles.control} block w-full min-w-0 min-h-(--control-min-height) bg-transparent py-2 font-sans text-(length:--type-size-body) text-ui-text disabled:cursor-not-allowed disabled:text-ui-text-muted`;

export function FormFieldMessages(props: FormFieldMessagesProps) {
  const { description, error, descriptionId, errorId, className } = props;
  const messageClassName = [className, "wrap-anywhere text-(length:--type-size-small)"].filter(Boolean).join(" ");

  return (
    <>
      {description && <p id={descriptionId} className={`${messageClassName} text-ui-text-muted`}>{description}</p>}
      {error && <p id={errorId} className={`${messageClassName} text-ui-danger`}>{error}</p>}
    </>
  );
}

export default function FormField(props: FormFieldProps) {
  const { controlId, label, messages, frameClassName, children } = props;
  const frameClasses = [styles.frame, "relative isolate min-w-0", frameClassName].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-2 font-sans">
      <label htmlFor={controlId} className="wrap-anywhere text-(length:--type-size-small) font-semibold text-ui-text">
        {label}
      </label>
      <div className={frameClasses}>{children}</div>
      <FormFieldMessages {...messages} />
    </div>
  );
}
