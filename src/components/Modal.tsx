import * as React from "react";
import { createPortal } from "react-dom";
import { cx } from "../utils";

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ open, onClose, title, footer, className, children, ...rest }: ModalProps) {
  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="cui-overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className={cx("cui-modal", className)}
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {title && (
          <div className="cui-modal__header">
            <div className="cui-modal__title">{title}</div>
          </div>
        )}
        <div className="cui-modal__body">{children}</div>
        {footer && <div className="cui-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

export function ModalFooter({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("cui-modal__footer", className)} {...rest} />;
}
