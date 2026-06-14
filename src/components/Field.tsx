import * as React from "react";
import { cx } from "../utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  hint?: React.ReactNode;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { hint, className, children, ...rest },
  ref
) {
  return (
    <label ref={ref} className={cx("cui-label", className)} {...rest}>
      {children}
      {hint != null && <span className="cui-label__hint">{hint}</span>}
    </label>
  );
});

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  help?: React.ReactNode;
  htmlFor?: string;
}

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, hint, error, help, htmlFor, className, children, ...rest },
  ref
) {
  const message = error != null ? error : help;
  return (
    <div ref={ref} className={cx("cui-field", className)} {...rest}>
      {label != null && (
        <Label htmlFor={htmlFor} hint={hint}>
          {label}
        </Label>
      )}
      {children}
      {message != null && (
        <span className={cx("cui-help", error != null && "cui-help--error")} role={error != null ? "alert" : undefined}>
          {message}
        </span>
      )}
    </div>
  );
});
