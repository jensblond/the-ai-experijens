// The files the greeting loads that git does not hold, copied without a shell so that
// `bun run` does the same on Windows, whose script shell has no `for`.
//   bun scripts/assets.mjs vendor   the packages' browser files into greeting/assets/vendor/
import { copyFileSync, mkdirSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const VENDOR = [
  "gsap/dist/gsap.min.js",
  "@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2",
  "qrcode-generator/dist/qrcode.js",
];

const mode = process.argv[2];
if (mode === "vendor") {
  mkdirSync(at("greeting/assets/vendor"), { recursive: true });
  for (const file of VENDOR)
    copyFileSync(at(`node_modules/${file}`), at(`greeting/assets/vendor/${basename(file)}`));
} else {
  console.error("usage: bun scripts/assets.mjs vendor");
  process.exit(2);
}
