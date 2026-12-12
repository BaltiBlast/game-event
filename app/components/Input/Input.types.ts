import type { ComponentPropsWithRef } from "react";

export type InputProps = ComponentPropsWithRef<"input"> & {
  label: string;
  description?: string;
  error?: string;
};
