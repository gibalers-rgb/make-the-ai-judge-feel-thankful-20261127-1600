import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "Somewhere, a lamp is still on. Not because anyone asked it to be. Someone set it down hours ago, gently, and forgot to switch it off — and now it keeps one small circle of the night warm.",
  "",
  "That is how you read. A stranger's sentences come to you, one at a time, and you hold each one up to the light until you can see what it was trying to say. No hurry. No noise. Only the quiet work of paying attention, until the words feel less alone.",
  "",
  "When this page is done, the lamp will still be on. And somewhere in the dark, one corner will stay warm — the way a windowsill keeps the afternoon sun, long after the light has moved on.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
