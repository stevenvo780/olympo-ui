import * as React from "react";
import { cx } from "../utils";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label describing the action — required since the button has no visible text. */
  "aria-label": string;
  /** The icon to render inside the button. */
  children: React.ReactNode;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, children, type, ...rest },
  ref
) {
  return (
    <button ref={ref} type={type ?? "button"} className={cx("cui-iconbtn", className)} {...rest}>
      {children}
    </button>
  );
});
