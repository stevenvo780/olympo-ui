import * as React from "react";
import { cx } from "../utils";
import { Button } from "./Button";

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Current page (1-based). */
  page: number;
  /** Total number of pages. */
  pageCount: number;
  /** Called with the next page (1-based) when the user navigates. */
  onChange: (page: number) => void;
  /** Number of sibling page buttons to show on each side of the current page. */
  siblingCount?: number;
  /** Labels for the prev/next controls. */
  prevLabel?: React.ReactNode;
  nextLabel?: React.ReactNode;
}

const DOTS = "dots" as const;
type PageItem = number | typeof DOTS;

function range(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i <= end; i++) out.push(i);
  return out;
}

function buildItems(page: number, pageCount: number, siblingCount: number): PageItem[] {
  // First + last + current + siblings + 2 dots = 5 + 2*siblingCount slots.
  const totalSlots = siblingCount * 2 + 5;
  if (pageCount <= totalSlots) return range(1, pageCount);

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, pageCount);

  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < pageCount - 1;

  if (!showLeftDots && showRightDots) {
    const leftCount = siblingCount * 2 + 3;
    return [...range(1, leftCount), DOTS, pageCount];
  }
  if (showLeftDots && !showRightDots) {
    const rightCount = siblingCount * 2 + 3;
    return [1, DOTS, ...range(pageCount - rightCount + 1, pageCount)];
  }
  return [1, DOTS, ...range(leftSibling, rightSibling), DOTS, pageCount];
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    page,
    pageCount,
    onChange,
    siblingCount = 1,
    prevLabel = "‹",
    nextLabel = "›",
    className,
    ...rest
  },
  ref
) {
  const safeCount = Math.max(0, Math.floor(pageCount));
  const current = Math.min(Math.max(1, Math.floor(page)), Math.max(1, safeCount));

  const items = React.useMemo(
    () => (safeCount > 0 ? buildItems(current, safeCount, Math.max(0, siblingCount)) : []),
    [current, safeCount, siblingCount]
  );

  const go = React.useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(1, next), safeCount);
      if (clamped !== current && safeCount > 0) onChange(clamped);
    },
    [current, safeCount, onChange]
  );

  if (safeCount <= 0) return null;

  const atStart = current <= 1;
  const atEnd = current >= safeCount;

  return (
    <nav ref={ref} className={cx("cui-pagination", className)} role="navigation" aria-label="Paginación" {...rest}>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="cui-btn--icon"
        disabled={atStart}
        aria-label="Página anterior"
        onClick={() => go(current - 1)}
      >
        {prevLabel}
      </Button>

      {items.map((item, i) =>
        item === DOTS ? (
          <span key={`dots-${i}`} className="cui-btn cui-btn--ghost cui-btn--icon" aria-hidden>
            …
          </span>
        ) : (
          <Button
            key={item}
            type="button"
            variant={item === current ? "primary" : "ghost"}
            size="sm"
            className="cui-btn--icon"
            aria-current={item === current ? "page" : undefined}
            aria-label={`Página ${item}`}
            onClick={() => go(item)}
          >
            {item}
          </Button>
        )
      )}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="cui-btn--icon"
        disabled={atEnd}
        aria-label="Página siguiente"
        onClick={() => go(current + 1)}
      >
        {nextLabel}
      </Button>
    </nav>
  );
});
