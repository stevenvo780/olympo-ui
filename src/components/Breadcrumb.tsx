import * as React from "react";
import { cx } from "../utils";

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  sep?: React.ReactNode;
}

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { items, sep = "/", className, ...rest },
  ref
) {
  return (
    <nav ref={ref} aria-label="Breadcrumb" className={cx("cui-breadcrumb", className)} {...rest}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {item.href && !isLast ? (
              <a href={item.href}>{item.label}</a>
            ) : (
              <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
            )}
            {!isLast && (
              <span className="cui-breadcrumb__sep" aria-hidden>
                {sep}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
});
