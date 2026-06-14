import * as React from "react";
import { cx } from "../utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

/**
 * Input — single-line text control. Forwards ref to the underlying <input>.
 * `invalid` is a convenience that maps to aria-invalid; an explicit
 * `aria-invalid` prop always wins (passthrough via `...rest`).
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, className, "aria-invalid": ariaInvalid, ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      className={cx("cui-input", className)}
      aria-invalid={ariaInvalid ?? (invalid ? true : undefined)}
      {...rest}
    />
  );
});

/**
 * InputGroup — joins an Input with addons (and/or buttons) into a single
 * seamless control. Children share rounded outer corners via `.cui-input-group`.
 */
export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {}
export const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cx("cui-input-group", className)} {...rest} />;
});

/**
 * InputAddon — a leading or trailing affix (icon, unit, prefix) for an InputGroup.
 */
export interface InputAddonProps extends React.HTMLAttributes<HTMLSpanElement> {}
export const InputAddon = React.forwardRef<HTMLSpanElement, InputAddonProps>(function InputAddon(
  { className, ...rest },
  ref
) {
  return <span ref={ref} className={cx("cui-input__addon", className)} {...rest} />;
});
