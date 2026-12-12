import type { ComponentPropsWithRef } from "react";

import type { FormFieldTextProps } from "../FormField/FormField.types";

export type SelectProps = Omit<ComponentPropsWithRef<"select">, "multiple" | "size" | "value" | "defaultValue"> &
  FormFieldTextProps & {
    value?: string | number;
    defaultValue?: string | number;
  };
