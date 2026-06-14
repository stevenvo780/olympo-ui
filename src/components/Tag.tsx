import * as React from "react";
import { cx } from "../utils";

export type TagTone = "neutral" | "primary" | "module" | "success" | "warning" | "danger" | "info";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color tone — maps to the shared `cui-badge--*` classes. */
  tone?: TagTone;
  /** Leading dot indicator. */
  dot?: boolean;
  /** When provided, renders a removable "x" control and fires this on activation. */
  onRemove?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Accessible label for the remove control. */
  removeLabel?: string;
}

/**
 * Tag — chip variant of Badge with an optional remove (x) affordance.
 * Reuses the `cui-badge` / `cui-badge--module` family of classes.
 */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { tone = "module", dot, onRemove, removeLabel = "Remove", className, children, ...rest },
  ref
) {
  return (
    <span
      ref={ref}
      className={cx("cui-badge", `cui-badge--${tone}`, dot && "cui-badge--dot", className)}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: 0,
            padding: 0,
            margin: 0,
            cursor: "pointer",
            color: "currentColor",
            font: "inherit",
            lineHeight: 1,
            opacity: 0.7,
          }}
        >
          <span aria-hidden>×</span>
        </button>
      )}
    </span>
  );
});
