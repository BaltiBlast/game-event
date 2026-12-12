import styles from "./Button.module.css";
import type { ButtonProps } from "./Button.types";

export default function Button(props: ButtonProps) {
  const { variant = "primary", type = "button", className, children, ...buttonProps } = props;

  return (
    <button
      {...buttonProps}
      type={type}
      data-variant={variant}
      className={[styles.button, "relative inline-grid min-h-(--control-min-height) min-w-(--control-min-height) max-w-full cursor-pointer align-middle font-pixel font-bold disabled:cursor-not-allowed", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={`${styles.face} flex items-center justify-center gap-2 px-4 py-2 text-center wrap-anywhere`}>
        {children}
      </span>
    </button>
  );
}
