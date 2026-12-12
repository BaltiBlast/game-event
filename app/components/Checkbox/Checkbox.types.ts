import type { ComponentPropsWithRef } from "react";

export type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "type"> & {
  label: string;
  description?: string;
  error?: string;
};
