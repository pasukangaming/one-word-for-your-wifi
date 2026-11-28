import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Word for Your Wi-Fi — make.fun bounty
// u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
//
// The entry is a single word describing my Wi-Fi. My Wi-Fi ghosts me:
// full bars one second, gone the next, mid-sentence, mid-call, no goodbye.
// It is funny at once, true to how home Wi-Fi actually behaves, and a
// fresh angle on the familiar annoyance — your network as a bad date
// who disappears without explanation.
const WORD = "Ghosting";

// Validate the entry before writing: the bounty wants exactly one word,
// so trim it and refuse to emit anything empty or containing whitespace.
const word = WORD.trim();
if (word.length === 0 || /\s/.test(word)) {
  console.error("entry must be exactly one non-empty word");
  process.exit(1);
}

const rawOutDir = process.env.OUTPUT_DIR;
const outDir = rawOutDir && rawOutDir.trim().length > 0 ? rawOutDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, word, "utf8");
console.error(`wrote "${word}" to ${outDir}/entry.txt`);
