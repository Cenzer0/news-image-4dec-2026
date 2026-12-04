// The World Today — Friday 4 December 2026 (make.fun news-image-20261204).
// Copies the entry image into the output directory, byte for byte, then
// verifies the copy against the source so a partial write can never pass
// as a finished entry.
// Node 22, standard library only; no network, no randomness, no clock reads,
// so two runs write identical bytes.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "entry.png");
const target = join(outDir, "entry.png");
// Guard the bounty limits up front: the file must be a whole PNG
// (8-byte signature) and at most 1 MiB, so a truncated or wrong file
// fails here instead of being handed to the judge.
const bytes = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length > 1048576 || !bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG of at most 1 MiB");
}
copyFileSync(source, target);
const digest = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
if (digest(source) !== digest(target)) {
  throw new Error("entry.png copy failed integrity check");
}
