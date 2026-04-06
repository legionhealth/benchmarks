import fs from "node:fs/promises";
import path from "node:path";

import { benchmarkDataset } from "../src/casebank.js";

const outputPath = path.resolve(
  process.cwd(),
  "data/public/ssri-refill-benchmark-public.v0.2.0.json",
);

async function main() {
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, JSON.stringify(benchmarkDataset, null, 2) + "\n", "utf8");
  console.log(`Wrote ${benchmarkDataset.cases.length} cases to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
