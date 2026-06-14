import * as React from "react";
import { cx } from "../utils";

export interface MenuItemData {
  label: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface MenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  trigger: React.ReactNode;
  items?: MenuItemData[];
  children?: React.ReactNode;
}

export const Menu = React.forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { trigger, items, children, className, ...rest },
  ref
) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement, []);

  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx("cui-menu-root", className)} style={{ position: "relative", display: "inline-block" }} {...rest}>
      <div
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        style={{ display: "inline-flex" }}
      >
        {trigger}
      </div>
      {open && (
        <div className="cui-menu" role="menu" style={{ position: "absolute", top: "100%", insetInlineStart: 0, marginTop: 4 }}>
          {items
            ? items.map((item, i) => (
                <MenuItem
                  key={i}
                  icon={item.icon}
                  onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                  }}
                >
                  {item.label}
                </MenuItem>
              ))
            : children}
        </div>
      )}
    </div>
  );
});

export interface MenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
}

export function MenuItem({ icon, className, children, ...rest }: MenuItemProps) {
  return (
    <div className={cx("cui-menu__item", className)} role="menuitem" tabIndex={-1} {...rest}>
      {icon}
      {children}
    </div>
  );
}
