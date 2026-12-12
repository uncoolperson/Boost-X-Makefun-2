// Boost-X entry program for the Dec 11 make.fun round.
//
// The four quote posts on X are the actual entry. All this little
// program has to do is hand the list of their addresses over to the
// grader: read POSTS.json from the repository root and write the same
// bytes into the output folder, then finish cleanly.
//
// Locations come from the environment so the same file works both in
// the grading sandbox (/bot in, /output out) and in a local checkout
// (MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out). Nothing here touches
// the network, the clock, or anything outside those two folders, so
// running it twice produces identical output both times.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(repoDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

try {
  const contents = readFileSync(sourcePath);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(targetPath, contents);
} catch (problem) {
  // A missing or unreadable POSTS.json means there is no entry to hand
  // in, so fail loudly instead of writing an empty list.
  console.error(`POSTS.json copy failed: ${(problem as Error).message}`);
  process.exit(1);
}
