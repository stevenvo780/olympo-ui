import * as React from "react";
import { createPortal } from "react-dom";
import { cx } from "../utils";

export interface DrawerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
}

export const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  { open, onClose, title, className, children, ...rest },
  ref
) {
  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="cui-overlay" onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className={cx("cui-drawer", className)}
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {title != null && <div className="cui-modal__header"><div className="cui-modal__title">{title}</div></div>}
        <div className="cui-modal__body">{children}</div>
      </div>
    </div>,
    document.body
  );
});
