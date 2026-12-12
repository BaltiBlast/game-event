import type { ComponentPropsWithRef } from "react";

export type BadgeProps = ComponentPropsWithRef<"span"> & {
  variant?: "neutral" | "success" | "warning" | "danger" | "accent";
};
