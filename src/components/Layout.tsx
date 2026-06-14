import * as React from "react";
import { cx } from "../utils";

/** Container — centered, max-width page wrapper. */
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {}
export function Container({ className, ...rest }: ContainerProps) {
  return <div className={cx("cui-container", className)} {...rest} />;
}

/** Stack — vertical flex column. `gap` overrides the default token spacing. */
export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: React.CSSProperties["gap"];
}
export function Stack({ gap, className, style, ...rest }: StackProps) {
  return (
    <div
      className={cx("cui-stack", className)}
      style={gap !== undefined ? { gap, ...style } : style}
      {...rest}
    />
  );
}

/** Row — horizontal flex row. `between` spreads ends, `wrap` allows wrapping. */
export interface RowProps extends React.HTMLAttributes<HTMLDivElement> {
  between?: boolean;
  wrap?: boolean;
  gap?: React.CSSProperties["gap"];
}
export function Row({ between, wrap, gap, className, style, ...rest }: RowProps) {
  return (
    <div
      className={cx("cui-row", between && "cui-row--between", wrap && "cui-row--wrap", className)}
      style={gap !== undefined ? { gap, ...style } : style}
      {...rest}
    />
  );
}

/** Grid — CSS grid. `cols` sets gridTemplateColumns (number → equal fractions, or any string). */
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: number | string;
  gap?: React.CSSProperties["gap"];
}
export function Grid({ cols, gap, className, style, ...rest }: GridProps) {
  const gridTemplateColumns =
    cols === undefined ? undefined : typeof cols === "number" ? `repeat(${cols}, minmax(0, 1fr))` : cols;
  const merged: React.CSSProperties | undefined =
    gridTemplateColumns !== undefined || gap !== undefined
      ? { ...(gridTemplateColumns !== undefined && { gridTemplateColumns }), ...(gap !== undefined && { gap }), ...style }
      : style;
  return <div className={cx("cui-grid", className)} style={merged} {...rest} />;
}

/** Spacer — flexible filler that pushes siblings apart inside a Row/Stack. */
export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {}
export function Spacer({ className, ...rest }: SpacerProps) {
  return <div className={cx("cui-spacer", className)} aria-hidden {...rest} />;
}
