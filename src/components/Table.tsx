import * as React from "react";
import { cx } from "../utils";

export interface TableWrapProps extends React.HTMLAttributes<HTMLDivElement> {}
export function TableWrap({ className, ...rest }: TableWrapProps) {
  return <div className={cx("cui-table-wrap", className)} {...rest} />;
}

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  compact?: boolean;
}
export const Table = React.forwardRef<HTMLTableElement, TableProps>(function Table(
  { compact, className, ...rest },
  ref
) {
  return <table ref={ref} className={cx("cui-table", compact && "cui-table--compact", className)} {...rest} />;
});

export const Thead = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  function Thead({ className, ...rest }, ref) {
    return <thead ref={ref} className={cx(className)} {...rest} />;
  }
);

export const Tbody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  function Tbody({ className, ...rest }, ref) {
    return <tbody ref={ref} className={cx(className)} {...rest} />;
  }
);

export const Tr = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  function Tr({ className, ...rest }, ref) {
    return <tr ref={ref} className={cx(className)} {...rest} />;
  }
);

export const Th = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  function Th({ className, ...rest }, ref) {
    return <th ref={ref} className={cx(className)} {...rest} />;
  }
);

export const Td = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  function Td({ className, ...rest }, ref) {
    return <td ref={ref} className={cx(className)} {...rest} />;
  }
);
