import * as React from "react";
import { cx } from "../utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, ...rest },
  ref
) {
  const input = <input ref={ref} type="checkbox" className={cx("cui-checkbox", !label && className)} {...rest} />;

  if (label == null) return input;

  return (
    <label className={cx("cui-row", className)}>
      {input}
      <span>{label}</span>
    </label>
  );
});
