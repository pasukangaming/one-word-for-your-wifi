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

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
