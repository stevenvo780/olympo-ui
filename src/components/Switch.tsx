import * as React from "react";
import { cx } from "../utils";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Controlled checked state. */
  checked?: boolean;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { className, checked, disabled, ...rest },
  ref
) {
  return (
    <label className={cx("cui-switch", className)}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        {...rest}
      />
      <span className="cui-switch__track">
        <span className="cui-switch__thumb" />
      </span>
    </label>
  );
});
