import * as React from "react";
import { cx } from "../utils";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title?: React.ReactNode;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { tone = "info", title, className, children, ...rest },
  ref
) {
  return (
    <div ref={ref} role="alert" className={cx("cui-alert", `cui-alert--${tone}`, className)} {...rest}>
      <div>
        {title && <div className="cui-alert__title">{title}</div>}
        {children}
      </div>
    </div>
  );
});
