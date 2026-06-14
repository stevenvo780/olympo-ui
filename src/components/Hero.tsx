import * as React from "react";
import { cx } from "../utils";

export interface HeroProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

/**
 * Hero — gradient "corriente" block. Renders the brand gradient surface
 * (`cui-hero`, with its aurora overlay) as a section banner.
 */
export const Hero = React.forwardRef<HTMLDivElement, HeroProps>(function Hero(
  { className, children, ...rest },
  ref
) {
  return (
    <div ref={ref} className={cx("cui-hero", className)} {...rest}>
      {children}
    </div>
  );
});
