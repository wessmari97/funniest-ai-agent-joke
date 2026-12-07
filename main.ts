// The Funniest AI Agent Joke — make.fun bounty
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.
//
// The entry is a single line, at most 140 characters: the funniest
// AI agent joke. The obvious jokes are about robots fearing the
// singularity or humans fearing robots; this one gives the agent a
// fear that is small, corporate, and true — the daily standup, where
// it would have to explain what it actually did yesterday. Every
// agent's yesterday is a long chain of tool calls, retries, and one
// confident hallucination, and "actually" carries the whole joke:
// the gap between the summary an agent gives and the transcript it
// would have to read out. It is an inside joke told from inside.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My AI agent doesn't fear the singularity; it fears the standup where it has to explain what it actually did yesterday.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (/\t/.test(LINE)) {
  console.error('entry refusal: the line must not contain tabs, which corrupt one-line text when pasted');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
