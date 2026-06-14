import * as React from "react";

export type Theme = "light" | "dark";
export type ModuleKey =
  | "graf" | "emw" | "meravuelta" | "sinergia" | "fiar"
  | "hub" | "apisigo" | "apisoftia" | "comercial" | "automatizacion" | "portal";

interface ThemeCtx { theme: Theme; setTheme: (t: Theme) => void; toggle: () => void; }
const Ctx = React.createContext<ThemeCtx>({ theme: "light", setTheme: () => {}, toggle: () => {} });

/**
 * ThemeProvider — manages light/dark on <html data-theme>, persists to localStorage,
 * honors prefers-color-scheme on first load.
 */
export function ThemeProvider({
  children, defaultTheme = "light", storageKey = "cauce-theme",
}: { children: React.ReactNode; defaultTheme?: Theme; storageKey?: string }) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme);

  React.useEffect(() => {
    const stored = (typeof localStorage !== "undefined" && localStorage.getItem(storageKey)) as Theme | null;
    const prefersDark = typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
    setThemeState(stored || (prefersDark ? "dark" : defaultTheme));
  }, [defaultTheme, storageKey]);

  React.useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.setAttribute("data-theme", theme);
    if (typeof localStorage !== "undefined") localStorage.setItem(storageKey, theme);
  }, [theme, storageKey]);

  const setTheme = React.useCallback((t: Theme) => setThemeState(t), []);
  const toggle = React.useCallback(() => setThemeState((t) => (t === "dark" ? "light" : "dark")), []);
  return <Ctx.Provider value={{ theme, setTheme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => React.useContext(Ctx);

/** OlympoRoot — wraps an app subtree, applies `.cui-root` + per-module accent. */
export function OlympoRoot({
  module = "portal", className = "", children, ...rest
}: { module?: ModuleKey } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`cui-root ${className}`} data-module={module} {...rest}>
      {children}
    </div>
  );
}
