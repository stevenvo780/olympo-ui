/** Tiny classNames joiner (no dependency). */
export type ClassValue = string | number | false | null | undefined | ClassValue[];
export function cx(...args: ClassValue[]): string {
  const out: string[] = [];
  for (const a of args) {
    if (!a) continue;
    if (Array.isArray(a)) out.push(cx(...a));
    else out.push(String(a));
  }
  return out.join(" ");
}
