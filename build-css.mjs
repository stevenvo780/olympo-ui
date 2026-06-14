// Concatenate fonts + tokens + component styles into one resolution-free stylesheet.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(p, "utf8");

const fonts = read(join(__dirname, "src/fonts.css"));
const tokens = read(join(__dirname, "../tokens/olympo.css"));
// strip the @import "@olympo/tokens/olympo.css" line from styles.css (tokens are inlined)
const styles = read(join(__dirname, "src/styles.css")).replace(/@import\s+["'][^"']*olympo\.css["'];?\s*/g, "");

mkdirSync(join(__dirname, "dist"), { recursive: true });
// @import rules must come first
const bundle = `${fonts}\n${tokens}\n${styles}\n`;
writeFileSync(join(__dirname, "dist/olympo-ui.css"), bundle);
console.log("[cauce/ui] wrote dist/olympo-ui.css (%d bytes)", bundle.length);
