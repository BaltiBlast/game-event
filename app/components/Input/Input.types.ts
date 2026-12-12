import type { ComponentPropsWithRef } from "react";

import type { FormFieldTextProps } from "../FormField/FormField.types";

export type InputProps = ComponentPropsWithRef<"input"> & FormFieldTextProps;
