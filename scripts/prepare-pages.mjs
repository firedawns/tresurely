/**
 * Copy the static client build to gh-pages/ and add the GitHub Pages SPA fallback.
 * Deep links such as /tresurely/join/STA-4821/token 404 on Pages; 404.html is the app shell.
 * Copy index.html unchanged. The prerendered shell contains a null byte the client expects.
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const clientDir = join(process.cwd(), "dist", "client");
const indexPath = join(clientDir, "index.html");
const outDir = join(process.cwd(), "gh-pages");

if (!existsSync(indexPath)) {
  console.error(`[pages] Expected ${indexPath}. Run with TRESURELY_PAGES=1.`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(clientDir, outDir, { recursive: true });
cpSync(indexPath, join(outDir, "404.html"));
writeFileSync(join(outDir, ".nojekyll"), "");
console.log(`[pages] Wrote ${outDir} (index.html, 404.html, .nojekyll).`);
