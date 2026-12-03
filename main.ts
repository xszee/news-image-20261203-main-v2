// news-image-20261203 (round 2, main account) — entry runner.
// Copies the finished one-page front page for 3 December 2026 into the
// output directory the make.fun harness provides.
import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const source = join(import.meta.dirname, "entry.png");
const target = join(outDir, "entry.png");

copyFileSync(source, target);
console.error(`copied entry.png to ${target}`);

const bytes = readFileSync(target);
if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  console.error("output is not a PNG file");
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const size = statSync(target).size;

console.error(`entry.png: ${width}x${height}, ${size} bytes`);
