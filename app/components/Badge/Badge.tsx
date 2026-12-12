import styles from "./Badge.module.css";
import type { BadgeProps } from "./Badge.types";

export default function Badge(props: BadgeProps) {
  const { variant = "neutral", className, children, ...spanProps } = props;

  return (
    <span
      {...spanProps}
      data-variant={variant}
      className={[
        styles.badge,
        "relative isolate inline-flex min-w-0 max-w-full items-center gap-1 px-2 py-1 align-middle font-sans text-(length:--type-size-small) font-medium wrap-anywhere [&>svg]:shrink-0",
        className,
      ].filter(Boolean).join(" ")}
    >
      {children}
    </span>
  );
}
