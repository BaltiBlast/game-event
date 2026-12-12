import styles from "./Card.module.css";
import type { CardProps } from "./Card.types";

export default function Card(props: CardProps) {
  const { variant = "default", className, children, ...containerProps } = props;

  return (
    <div
      {...containerProps}
      data-variant={variant}
      className={[styles.card, "relative isolate min-w-0 max-w-full p-4 wrap-anywhere sm:p-6", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span aria-hidden="true" className={styles.surface} />
      {children}
    </div>
  );
}
