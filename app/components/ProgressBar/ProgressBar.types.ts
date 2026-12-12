import type { ComponentPropsWithRef } from "react";

export type ProgressBarProps = Omit<ComponentPropsWithRef<"progress">, "value" | "max" | "children"> & {
  value: number;
  max?: number;
  label: string;
  variant?: "primary" | "success";
  showValue?: boolean;
};
