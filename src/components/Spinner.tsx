import * as React from "react";
import { cx } from "../utils";

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Diameter in px, applied via inline width/height. Defaults to the CSS size (20px). */
  size?: number;
  /** Accessible label announced to assistive tech. */
  label?: string;
}

export function Spinner({ size, label = "Cargando", className, style, ...rest }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cx("cui-spinner", className)}
      style={size != null ? { width: size, height: size, ...style } : style}
      {...rest}
    />
  );
}
