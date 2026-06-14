import * as React from "react";
import { cx } from "../utils";

export type BadgeTone = "neutral" | "primary" | "module" | "success" | "warning" | "danger" | "info";
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  dot?: boolean;
}
export function Badge({ tone = "neutral", dot, className, ...rest }: BadgeProps) {
  return <span className={cx("cui-badge", `cui-badge--${tone}`, dot && "cui-badge--dot", className)} {...rest} />;
}
