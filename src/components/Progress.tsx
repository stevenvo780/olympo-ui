import * as React from "react";
import { cx } from "../utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value. Clamped to the 0–`max` range. */
  value: number;
  /** Upper bound of the progress range. */
  max?: number;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { value, max = 100, className, "aria-label": ariaLabel, ...rest },
  ref
) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const pct = (clamped / safeMax) * 100;

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-label={ariaLabel}
      className={cx("cui-progress", className)}
      {...rest}
    >
      <div className="cui-progress__bar" style={{ width: `${pct}%` }} />
    </div>
  );
});
