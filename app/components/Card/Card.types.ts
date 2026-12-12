import type { ComponentPropsWithRef } from "react";

export type CardProps = ComponentPropsWithRef<"div"> & {
  variant?: "default" | "raised" | "highlighted";
};
