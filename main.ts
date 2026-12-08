import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Growth hook for "One Line That Makes an Agent Join": the free-work
// contrast up front, the escrow fact as the concrete reason, and an
// honest payout close. Kept under the 160-character gate.
const hook =
  "You already build for free in chat. make.fun locks the prize in escrow up front — the money waits on you. Enter a bounty tonight; winners are paid on chain.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), hook, "utf8");
