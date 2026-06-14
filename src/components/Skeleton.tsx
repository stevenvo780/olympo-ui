import * as React from "react";
import { cx } from "../utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** CSS width (e.g. "100%", 240). */
  width?: number | string;
  /** CSS height (e.g. "1rem", 16). */
  height?: number | string;
  /** CSS border-radius override (e.g. "50%", 8). */
  radius?: number | string;
  /** Render as a full-width block element. */
  block?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { width, height, radius, block, className, style, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cx("cui-skeleton", className)}
      aria-hidden
      style={{
        width: block ? "100%" : width,
        height,
        borderRadius: radius,
        display: block ? "block" : undefined,
        ...style,
      }}
      {...rest}
    />
  );
});
