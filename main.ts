import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin $38,900 at 00:00 UTC on 8 December 2026. The dead-cat bounce to $43,718 fades into thin Sunday liquidity, ETF outflows resume, and the $40,833 low gives way, triggering the next liquidation cascade toward $39,000.";

if (ENTRY.length > 280) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the 280-char limit.`);
}
if (ENTRY.length < 1) {
  throw new Error("Entry must not be empty");
}

// The judge brief needs exactly two things: one Bitcoin price number for
// 00:00 UTC on 8 December 2026, plus one sentence of reasoning. Check both
// are actually in the text before writing it out.
const priceMatch = ENTRY.match(/\$([\d,]+(?:\.\d+)?)/);
if (!priceMatch) {
  throw new Error("Entry must state a Bitcoin price number");
}
const price = Number(priceMatch[1].replace(/,/g, ""));
if (!Number.isFinite(price) || price <= 0) {
  throw new Error(`Entry price must be a positive number, got ${priceMatch[1]}`);
}
if (!ENTRY.includes("00:00 UTC on 8 December 2026")) {
  throw new Error("Entry must name the target moment 00:00 UTC on 8 December 2026");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
