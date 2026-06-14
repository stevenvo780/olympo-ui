import * as React from "react";
import { createPortal } from "react-dom";
import { cx } from "../utils";

export type ToastVariant = "default" | "success" | "danger" | "warning";

export interface ToastOptions {
  /** Main message rendered in the toast body. */
  message: React.ReactNode;
  /** Optional emphasized title shown above the message. */
  title?: React.ReactNode;
  /** Visual variant; maps to cui-toast--* modifier classes. */
  variant?: ToastVariant;
  /** Auto-dismiss delay in ms. Use 0 (or negative) to keep it sticky. Default 4000. */
  duration?: number;
}

export interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastCtx {
  toast: (opts: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const Ctx = React.createContext<ToastCtx | null>(null);

const DEFAULT_DURATION = 4000;

/**
 * ToastProvider — self-contained context that owns the toast stack and renders
 * the <Toaster> portal. Wrap your app subtree once; consume via useToast().
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const idRef = React.useRef(0);
  const timers = React.useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = React.useCallback((id: number) => {
    const t = timers.current.get(id);
    if (t) {
      clearTimeout(t);
      timers.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback(
    (opts: ToastOptions) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev, { ...opts, id }]);
      const duration = opts.duration ?? DEFAULT_DURATION;
      if (duration > 0 && typeof window !== "undefined") {
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), duration)
        );
      }
      return id;
    },
    [dismiss]
  );

  React.useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((t) => clearTimeout(t));
      map.clear();
    };
  }, []);

  const value = React.useMemo<ToastCtx>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </Ctx.Provider>
  );
}

/** Hook to push toasts from anywhere under a ToastProvider. */
export function useToast(): { toast: (opts: ToastOptions) => number; dismiss: (id: number) => void } {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useToast must be used within a <ToastProvider>");
  return ctx;
}

export interface ToasterProps extends React.HTMLAttributes<HTMLDivElement> {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

/** Toaster — renders the stack of active toasts into a portal on <body>. */
export function Toaster({ toasts, onDismiss, className, ...rest }: ToasterProps) {
  if (typeof document === "undefined") return null;

  const stack = (
    <div className={cx("cui-toaster", className)} role="region" aria-live="polite" {...rest}>
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cx("cui-toast", t.variant && t.variant !== "default" && `cui-toast--${t.variant}`)}
          role={t.variant === "danger" ? "alert" : "status"}
          onClick={() => onDismiss(t.id)}
        >
          {t.title && <div className="cui-card__title">{t.title}</div>}
          <div>{t.message}</div>
        </div>
      ))}
    </div>
  );

  return createPortal(stack, document.body);
}
