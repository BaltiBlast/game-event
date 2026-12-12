import type { ComponentPropsWithRef } from "react";

export type TextareaProps = ComponentPropsWithRef<"textarea"> & {
  label: string;
  description?: string;
  error?: string;
};
