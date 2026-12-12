import { useId } from "react";

import styles from "./Input.module.css";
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

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const descriptionIds = [describedBy, descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-2 font-sans">
      <label htmlFor={inputId} className="wrap-anywhere text-(length:--type-size-small) font-semibold text-ui-text">
        {label}
      </label>
      <div className={`${styles.frame} relative isolate min-w-0`}>
        <input
          {...inputProps}
          id={inputId}
          type={type}
          aria-describedby={descriptionIds || undefined}
          aria-invalid={error ? true : ariaInvalid}
          className={[
            styles.input,
            "block w-full min-w-0 min-h-(--control-min-height) bg-transparent px-3 py-2 font-sans text-(length:--type-size-body) text-ui-text placeholder:text-ui-text-muted disabled:cursor-not-allowed disabled:text-ui-text-muted",
            className,
          ].filter(Boolean).join(" ")}
        />
      </div>
      {description && (
        <p id={descriptionId} className="wrap-anywhere text-(length:--type-size-small) text-ui-text-muted">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="wrap-anywhere text-(length:--type-size-small) text-ui-danger">
          {error}
        </p>
      )}
    </div>
  );
}
