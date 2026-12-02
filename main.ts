// Sell Sunscreen to a Vampire — entry program (Node stdlib only).
// Writes a single selling line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Vampire, buy this sunscreen and finally attend your great-great-granddaughter's noon wedding instead of sending a bat with your regrets.";

// Gate: the entry must be 1-199 characters of non-whitespace UTF-8 text.
if (ENTRY.trim().length < 1 || ENTRY.length > 199) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-199 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
