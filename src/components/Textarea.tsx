import * as React from "react";
import { cx } from "../utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, "aria-invalid": ariaInvalid, ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      className={cx("cui-textarea", className)}
      aria-invalid={ariaInvalid ?? (invalid ? true : undefined)}
      {...rest}
    />
  );
});
