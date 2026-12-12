import type { AriaAttributes, ReactNode } from "react";

export type FormFieldTextProps = {
  label: string;
  description?: string;
  error?: string;
};

export type FormFieldAttributes = Pick<FormFieldTextProps, "description" | "error"> &
  Pick<AriaAttributes, "aria-describedby" | "aria-invalid"> & { id?: string };

export type FormFieldMessagesProps = Pick<FormFieldTextProps, "description" | "error"> & {
  descriptionId?: string;
  errorId?: string;
  className?: string;
};

export type FormFieldProps = Pick<FormFieldTextProps, "label"> & {
  controlId: string;
  messages: FormFieldMessagesProps;
  frameClassName?: string;
  children: ReactNode;
};
