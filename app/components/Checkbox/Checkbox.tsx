import { useId } from "react";

import Icon from "../Icon/Icon";
import styles from "./Checkbox.module.css";
import type { CheckboxProps } from "./Checkbox.types";

export default function Checkbox(props: CheckboxProps) {
  const {
    label,
    description,
    error,
    id,
    className,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...inputProps
  } = props;

  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId = description ? `${checkboxId}-description` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const descriptionIds = [describedBy, descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <div className="min-w-0 font-sans">
      <label
        htmlFor={checkboxId}
        className={`${styles.label} relative grid min-h-(--control-min-height) min-w-(--control-min-height) grid-cols-[var(--control-min-height)_minmax(0,1fr)] items-center text-ui-text`}
      >
        <input
          {...inputProps}
          id={checkboxId}
          type="checkbox"
          aria-describedby={descriptionIds || undefined}
          aria-invalid={error ? true : ariaInvalid}
          className={[
            styles.control,
            "absolute start-0 top-1/2 m-0 size-(--control-min-height) -translate-y-1/2 cursor-inherit opacity-0",
            className,
          ].filter(Boolean).join(" ")}
        />
        <span aria-hidden="true" className={`${styles.box} pointer-events-none relative isolate grid size-6 place-items-center justify-self-center`}>
          <Icon name="check" size={16} className={styles.mark} />
        </span>
        <span className="py-2 wrap-anywhere text-(length:--type-size-body)">{label}</span>
      </label>
      {description && (
        <p id={descriptionId} className="mt-1 ps-(--control-min-height) wrap-anywhere text-(length:--type-size-small) text-ui-text-muted">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 ps-(--control-min-height) wrap-anywhere text-(length:--type-size-small) text-ui-danger">
          {error}
        </p>
      )}
    </div>
  );
}
