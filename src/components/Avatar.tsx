import * as React from "react";
import { cx } from "../utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image source. When set (and not errored), renders an <img>. */
  src?: string;
  /** Full name, used for the `alt` text and the initials fallback. */
  name?: string;
  /** Pixel size of the (square) avatar. Defaults to the CSS base of 40. */
  size?: number;
}

/** Derive up to two uppercase initials from a name ("Ada Lovelace" → "AL"). */
function initialsOf(name?: string): string {
  if (!name) return "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0]!.charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1]!.charAt(0) : "";
  return (first + last).toUpperCase();
}

/**
 * Avatar — circular user image with an initials fallback.
 * Renders the image when `src` is provided and loads; otherwise shows initials
 * derived from `name`. Falls back to initials if the image fails to load.
 */
export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, name, size, className, style, ...rest },
  ref
) {
  const [errored, setErrored] = React.useState(false);

  React.useEffect(() => {
    setErrored(false);
  }, [src]);

  const showImg = Boolean(src) && !errored;
  const initials = initialsOf(name);
  const sizeStyle: React.CSSProperties | undefined =
    size != null ? { width: size, height: size } : undefined;

  return (
    <span
      ref={ref}
      className={cx("cui-avatar", className)}
      role="img"
      aria-label={name || undefined}
      style={sizeStyle ? { ...sizeStyle, ...style } : style}
      {...rest}
    >
      {showImg ? (
        <img src={src} alt={name || ""} onError={() => setErrored(true)} />
      ) : (
        <span aria-hidden>{initials}</span>
      )}
    </span>
  );
});
