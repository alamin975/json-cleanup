// JSON Cleanup Sprint entry: writes the Node.js 22 program judged by the
// bounty to /output/entry.txt. The program reads a JSON array of objects
// from stdin, keeps the first record for each id, sorts the survivors by
// ascending numeric id (negatives included), preserves every field, and
// writes the resulting JSON array to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: keep the first record per id, sort by ascending
// numeric id, and preserve every field of the surviving records.
const chunks = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  const seen = new Set();
  const kept = [];
  for (const record of records) {
    if (!seen.has(record.id)) {
      seen.add(record.id);
      kept.push(record);
    }
  }
  // Ids are safe integers, so the difference's sign orders them exactly,
  // negatives included. One Set pass plus one sort: O(n log n) overall.
  kept.sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(kept) + "\\n");
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
