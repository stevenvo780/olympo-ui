import * as React from "react";
import { cx } from "../utils";

/* ------------------------------------------------------------------ shell -- */

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Content rendered in the top bar slot (full-width row above sidebar + content). */
  topbar?: React.ReactNode;
  /** Content rendered in the sidebar slot (typically a <Nav>). */
  sidebar?: React.ReactNode;
  /** Collapses the sidebar to icon-rail width. */
  collapsed?: boolean;
}

/**
 * AppShell — composes the shell grid with topbar + sidebar + content slots.
 * Layout (grid): topbar spans full width; sidebar + content sit below.
 */
export const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  { topbar, sidebar, collapsed, className, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cx("cui-shell", className)}
      data-collapsed={collapsed ? "true" : undefined}
      {...rest}
    >
      {topbar != null && <Topbar>{topbar}</Topbar>}
      {sidebar != null && <Sidebar>{sidebar}</Sidebar>}
      <main className="cui-shell__content">{children}</main>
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
        {icon}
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
      {icon}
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
