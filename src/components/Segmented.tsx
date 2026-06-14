import * as React from "react";
import { cx } from "../utils";

export interface SegmentedOption {
  label: React.ReactNode;
  value: string;
}

export interface SegmentedProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options: SegmentedOption[];
  value: string;
  onChange?: (value: string) => void;
}

export const Segmented = React.forwardRef<HTMLDivElement, SegmentedProps>(function Segmented(
  { options, value, onChange, className, ...rest },
  ref
) {
  return (
    <div ref={ref} role="tablist" className={cx("cui-segmented", className)} {...rest}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            data-active={active || undefined}
            className="cui-segmented__item"
            onClick={() => onChange?.(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
});
