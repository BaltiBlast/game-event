import type { ComponentPropsWithRef } from "react";

import type { FormFieldTextProps } from "../FormField/FormField.types";

export type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "type"> & FormFieldTextProps;
