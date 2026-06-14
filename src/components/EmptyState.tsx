import * as React from "react";
import { cx } from "../utils";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { icon, title, description, action, className, children, ...rest },
  ref
) {
  return (
    <div ref={ref} className={cx("cui-empty", className)} {...rest}>
      {icon != null && (
        <div className="cui-empty__icon" aria-hidden>
          {icon}
        </div>
      )}
      <div className="cui-empty__title">{title}</div>
      {description != null && <div className="cui-empty__description">{description}</div>}
      {children}
      {action != null && <div className="cui-empty__action">{action}</div>}
    </div>
  );
});
