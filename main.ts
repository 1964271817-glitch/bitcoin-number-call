import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin $38,900 at 00:00 UTC on 8 December 2026. The dead-cat bounce to $43,718 fades into thin Sunday liquidity, ETF outflows resume, and the $40,833 low gives way, triggering the next liquidation cascade toward $39,000.";

if (ENTRY.length > 280) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the 280-char limit.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
