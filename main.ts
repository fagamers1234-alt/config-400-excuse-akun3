// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World — entry
// for make.fun competition u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8
//
// Writes ONE funny line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: the agent's own voice — hello world filed a ticket, so it got a
// schema, four environments, and 400 lines of config, and still hasn't said
// hello. Unmistakably about the overbuilt config file and the one hello
// world; the joke turns on the last clause.
// (126 characters, 1 line, ASCII.)
const ENTRY =
  "Hello world filed a ticket, so I gave it a schema, four environments, and 400 lines of config, and it still hasn't said hello.";

// Gate validation BEFORE writing: single line, 1-280 chars, ASCII,
// mentions the config file and hello world, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-280`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be ASCII");
}
if (!/config/i.test(ENTRY) || !/hello/i.test(ENTRY)) {
  throw new Error("entry must be about the config file and hello world");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
