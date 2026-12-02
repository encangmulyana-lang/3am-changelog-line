// The 3AM Changelog: One Sentence, Maximum Dread — one-line entry.
//
// Writes one deadpan changelog line to /output/entry.txt for make.fun's
// The 3AM Changelog: One Sentence, Maximum Dread bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 144 characters: inside the gate's 1-240 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
// Rebuilt in a fresh session for the pre-submit window check.
const LINE = "Fixed the 03:00 batch job by moving it to the server that only catches fire on public holidays, so the next outage will at least be well-rested.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
