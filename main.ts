// One Line, One Excuse — make.fun entry (u-gendhis-one-line-one-excuse-cf344000)
// Writes a single funny sentence excusing a game studio's latest delay
// to /output/entry.txt. Deterministic: no randomness, no network, no file
// reads outside the repo. Node 22, builtins only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We're delaying the game again because the in-game map turned out more accurate than the real city it's based on, and the council is now using it to plan roadworks.";

if (LINE.length > 200) {
  throw new Error(`Entry line is ${LINE.length} chars, over the 200-char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
