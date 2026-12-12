import { useId } from "react";

import styles from "./ProgressBar.module.css";
import type { ProgressBarProps } from "./ProgressBar.types";

export default function ProgressBar(props: ProgressBarProps) {
  const { value, max = 100, label, variant = "primary", showValue = false, className, id, ...progressProps } = props;
  const generatedId = useId();
  const progressId = id ?? generatedId;
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? Math.min(Math.max(value, 0), safeMax) : 0;
  const percentage = (safeValue / safeMax) * 100;

  return (
    <div
      data-variant={variant}
      className={["grid min-w-0 gap-2 font-sans", className].filter(Boolean).join(" ")}
    >
      <div className="flex items-start justify-between gap-2 text-(length:--type-size-small)">
        <label htmlFor={progressId} className="min-w-0 wrap-anywhere font-semibold text-ui-text">
          {label}
        </label>
        {showValue && (
          <span aria-hidden="true" className="shrink-0 font-mono text-ui-text-muted">
            {Math.round(percentage)} %
          </span>
        )}
      </div>
      <progress
        {...progressProps}
        id={progressId}
        value={safeValue}
        max={safeMax}
        className="sr-only forced-colors:not-sr-only forced-colors:block forced-colors:h-5 forced-colors:w-full"
      />
      <div aria-hidden="true" className={`${styles.track} relative isolate h-5 min-w-0 forced-colors:hidden`}>
        <div className={`${styles.surface} h-full overflow-hidden`}>
          <span className={`${styles.fill} block h-full`} style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </div>
  );
}
