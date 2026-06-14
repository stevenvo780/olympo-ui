import * as React from "react";
import { cx } from "../utils";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text shown inside the floating bubble. */
  label: React.ReactNode;
  /** Trigger element the tooltip describes. */
  children: React.ReactNode;
  /** Side of the trigger the bubble appears on. */
  placement?: TooltipPlacement;
}

/**
 * Tooltip — wraps a trigger and reveals a floating `cui-tooltip` bubble on
 * hover or keyboard focus. Pure, dependency-free and SSR-safe.
 */
export const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { label, children, placement = "top", className, onMouseEnter, onMouseLeave, onFocus, onBlur, ...rest },
  ref
) {
  const [open, setOpen] = React.useState(false);
  const tipId = React.useId();

  const show = React.useCallback(() => setOpen(true), []);
  const hide = React.useCallback(() => setOpen(false), []);

  const pos: React.CSSProperties =
    placement === "bottom"
      ? { top: "100%", left: "50%", transform: "translate(-50%, 6px)" }
      : placement === "left"
      ? { right: "100%", top: "50%", transform: "translate(-6px, -50%)" }
      : placement === "right"
      ? { left: "100%", top: "50%", transform: "translate(6px, -50%)" }
      : { bottom: "100%", left: "50%", transform: "translate(-50%, -6px)" };

  return (
    <span
      ref={ref}
      className={cx("cui-tooltip-wrap", className)}
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={(e) => {
        show();
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        hide();
        onMouseLeave?.(e);
      }}
      onFocus={(e) => {
        show();
        onFocus?.(e);
      }}
      onBlur={(e) => {
        hide();
        onBlur?.(e);
      }}
      {...rest}
    >
      {React.isValidElement(children)
        ? React.cloneElement(children as React.ReactElement<{ "aria-describedby"?: string }>, {
            "aria-describedby": tipId,
          })
        : children}
      <span
        id={tipId}
        role="tooltip"
        hidden={!open}
        className="cui-tooltip"
        style={{ position: "absolute", whiteSpace: "nowrap", pointerEvents: "none", zIndex: 1000, ...pos }}
      >
        {label}
      </span>
    </span>
  );
});
