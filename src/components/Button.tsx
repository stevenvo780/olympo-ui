import * as React from "react";
import { cx } from "../utils";

export type ButtonVariant = "primary" | "accent" | "module" | "secondary" | "ghost" | "danger" | "link";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", block, loading, leftIcon, rightIcon, className, children, disabled, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cx("cui-btn", `cui-btn--${variant}`, size !== "md" && `cui-btn--${size}`, block && "cui-btn--block", className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="cui-spinner" aria-hidden /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
});
