import * as React from "react";
import { cx } from "../utils";

/* ------------------------------------------------------------------ icons -- */

// Iconos inline (lucide Menu / X) — el library es zero-dep, así que replicamos
// la geometría exacta de lucide-react en SVG en vez de añadir la dependencia.
// Decorativos: el aria-label del botón aporta el nombre accesible.
const iconBaseProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false as const,
};

/** MenuIcon — equivalente a lucide-react `Menu` (tres líneas). */
function MenuIcon() {
  return (
    <svg {...iconBaseProps}>
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

/** CloseIcon — equivalente a lucide-react `X` (dos trazos cruzados). */
function CloseIcon() {
  return (
    <svg {...iconBaseProps}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

/* ------------------------------------------------------------------ shell -- */

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Content rendered in the top bar slot (full-width row above sidebar + content). */
  topbar?: React.ReactNode;
  /** Content rendered in the sidebar slot (typically a <Nav>). */
  sidebar?: React.ReactNode;
  /** Collapses the sidebar to icon-rail width. */
  collapsed?: boolean;
  /**
   * Accessible label for the sidebar landmark (passed to aria-label on <aside>).
   * Defaults to "Navegación" when not provided.
   */
  sidebarLabel?: string;
  /**
   * Label for the skip-to-content link. Defaults to "Saltar al contenido".
   * Set to null to suppress the skip link (not recommended for a11y).
   */
  skipLabel?: string | null;
}

/**
 * AppShell — composes the shell grid with topbar + sidebar + content slots.
 * Layout (grid): topbar spans full width; sidebar + content sit below.
 *
 * a11y: renders a skip-link as first child, gives <main id="cui-main"> and
 * <aside aria-label> so AT can navigate landmarks; the hamburger icon (inline
 * lucide SVG) is aria-hidden so the button label is the only name announced.
 */
export const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  { topbar, sidebar, collapsed, sidebarLabel = "Navegación", skipLabel = "Saltar al contenido", className, children, ...rest },
  ref
) {
  // Mobile drawer state: the sidebar is off-canvas on small screens and opened
  // via the hamburger in the topbar. Lives here so EVERY app inherits responsive
  // nav from prizma-ui instead of reimplementing it (audit: behavioural modularity).
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const closeMobile = React.useCallback(() => setMobileOpen(false), []);

  return (
    <div
      ref={ref}
      className={cx("cui-shell", className)}
      data-collapsed={collapsed ? "true" : undefined}
      data-mobile-open={mobileOpen ? "true" : undefined}
      {...rest}
    >
      {/* Skip-link: off-screen until focused; jumps to <main id="cui-main">. */}
      {skipLabel != null && (
        <a className="cui-skip-link" href="#cui-main">
          {skipLabel}
        </a>
      )}
      {topbar != null && (
        <Topbar>
          {sidebar != null && (
            <button
              type="button"
              className="cui-shell__menu-btn"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {/* Iconos lucide-equivalentes; el aria-label del botón es el nombre accesible. */}
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          )}
          {topbar}
        </Topbar>
      )}
      {sidebar != null && (
        <Sidebar aria-label={sidebarLabel} onClick={closeMobile}>{sidebar}</Sidebar>
      )}
      {sidebar != null && (
        <div className="cui-shell__backdrop" onClick={closeMobile} aria-hidden="true" />
      )}
      {/* id="cui-main" is the skip-link target and the main content landmark. */}
      <main id="cui-main" className="cui-shell__content">{children}</main>
    </div>
  );
});

/* ----------------------------------------------------------------- topbar -- */

export type TopbarProps = React.HTMLAttributes<HTMLElement>;

/** Topbar — full-width header row of the shell. */
export const Topbar = React.forwardRef<HTMLElement, TopbarProps>(function Topbar(
  { className, ...rest },
  ref
) {
  return <header ref={ref} className={cx("cui-shell__topbar", className)} {...rest} />;
});

/* ---------------------------------------------------------------- sidebar -- */

export type SidebarProps = React.HTMLAttributes<HTMLElement>;

/** Sidebar — vertical navigation rail of the shell. */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  { className, ...rest },
  ref
) {
  return <aside ref={ref} className={cx("cui-shell__sidebar", className)} {...rest} />;
});

/* -------------------------------------------------------------------- nav -- */

export type NavProps = React.HTMLAttributes<HTMLElement>;

/** Nav — wrapper for a stack of NavItems / NavGroups. */
export const Nav = React.forwardRef<HTMLElement, NavProps>(function Nav(
  { className, ...rest },
  ref
) {
  return <nav ref={ref} className={cx("cui-nav", className)} {...rest} />;
});

/* --------------------------------------------------------------- nav item -- */

export interface NavItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
  /** Marks the item as the current/active route. */
  active?: boolean;
  /** Leading icon node. */
  icon?: React.ReactNode;
  /** When set, renders as an anchor; otherwise renders as a button. */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

/**
 * NavItem — a single navigation entry. Renders as an <a> when `href` is given,
 * otherwise as a <button>.
 */
export const NavItem = React.forwardRef<HTMLElement, NavItemProps>(function NavItem(
  { active, icon, href, className, children, ...rest },
  ref
) {
  const cls = cx("cui-nav__item", className);
  const activeAttr = active ? "true" : undefined;

  if (href != null) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={cls}
        href={href}
        data-active={activeAttr}
        aria-current={active ? "page" : undefined}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {/* Icon/emoji glyphs are decorative; the link text provides the accessible name. */}
        {icon != null && <span aria-hidden="true" className="cui-nav__item-icon">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={cls}
      data-active={activeAttr}
      aria-current={active ? "page" : undefined}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {/* Icon/emoji glyphs are decorative; the button text provides the accessible name. */}
      {icon != null && <span aria-hidden="true" className="cui-nav__item-icon">{icon}</span>}
      {children}
    </button>
  );
});

/* -------------------------------------------------------------- nav group -- */

export interface NavGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Section label shown above the grouped items. */
  label?: React.ReactNode;
}

/** NavGroup — a labelled section of NavItems. */
export const NavGroup = React.forwardRef<HTMLDivElement, NavGroupProps>(function NavGroup(
  { label, className, children, ...rest },
  ref
) {
  return (
    <div ref={ref} className={className} {...rest}>
      {label != null && <div className="cui-nav__group-label">{label}</div>}
      {children}
    </div>
  );
});
