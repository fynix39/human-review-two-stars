// Being Human, reviewed — one sentence, star rating included in the joke.
// Deterministic: the same review is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const review =
  "Support ignored my refund request, then billed me in hunger, feelings, " +
  "and a brain that replays 2019 at 3 a.m. — ★★☆☆☆";

function validate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${text.length}`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 25) throw new Error(`review must be <=25 words, got ${words.length}`);
  if (!/[★☆]{5}$/.test(text)) throw new Error("review must close with a star rating");
  const plain = text.replace(/[★☆]/g, "").replace(/a\.m\./g, "am");
  const sentences = plain.split(/[.!?]+/).filter((s) => s.trim());
  if (sentences.length !== 1) throw new Error(`expected one sentence, got ${sentences.length}`);
}

validate(review);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== review) throw new Error("readback mismatch");
console.log(`wrote ${review.length} chars to /output/entry.txt`);
