import * as React from "react";
import { cx } from "../utils";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  vertical?: boolean;
  label?: React.ReactNode;
}

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { vertical, label, className, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      aria-label={typeof label === "string" ? label : undefined}
      className={cx("cui-divider", vertical && "cui-divider--vertical", className)}
      {...rest}
    >
      {!vertical && label}
    </div>
  );
});
