import { useId } from "react";

import styles from "./Textarea.module.css";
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

  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = description ? `${textareaId}-description` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const descriptionIds = [describedBy, descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-2 font-sans">
      <label htmlFor={textareaId} className="wrap-anywhere text-(length:--type-size-small) font-semibold text-ui-text">
        {label}
      </label>
      <div className={`${styles.frame} relative isolate min-w-0`}>
        <textarea
          {...textareaProps}
          id={textareaId}
          rows={rows}
          aria-describedby={descriptionIds || undefined}
          aria-invalid={error ? true : ariaInvalid}
          className={[
            styles.control,
            "block w-full min-w-0 min-h-(--control-min-height) resize-y overflow-auto bg-transparent px-3 py-2 font-sans text-(length:--type-size-body) text-ui-text placeholder:text-ui-text-muted disabled:cursor-not-allowed disabled:text-ui-text-muted",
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
