import * as React from "react";
import { cx } from "../utils";

export type StatTrend = "up" | "down";

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: React.ReactNode;
  trend?: StatTrend;
}

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(function Stat(
  { label, value, delta, trend, className, ...rest },
  ref
) {
  return (
    <div ref={ref} className={cx("cui-stat", className)} {...rest}>
      <div className="cui-stat__label">{label}</div>
      <div className="cui-stat__value">{value}</div>
      {delta != null && (
        <div className={cx("cui-stat__delta", trend && `cui-stat__delta--${trend}`)}>{delta}</div>
      )}
    </div>
  );
});
