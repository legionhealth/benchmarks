import fs from "node:fs/promises";
import path from "node:path";

import { scorePredictions } from "../src/score.js";
import type { BenchmarkDataset, RunOutput } from "../src/types.js";

function parseArgs(argv: string[]) {
  const args = new Map<string, string>();
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) continue;
    args.set(token.slice(2), argv[index + 1] ?? "true");
    index += 1;
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const resultsPath = args.get("results");
  if (!resultsPath) {
    throw new Error("Missing --results <path>");
  }

  const datasetPath = path.resolve(
    process.cwd(),
    "data/public/ssri-refill-benchmark-public.v0.2.0.json",
  );
  const dataset = JSON.parse(await fs.readFile(datasetPath, "utf8")) as BenchmarkDataset;
  const run = JSON.parse(await fs.readFile(path.resolve(process.cwd(), resultsPath), "utf8")) as RunOutput;

  const splitCases = dataset.cases.filter((item) => item.split === run.split);
  const metrics = scorePredictions(splitCases, run.predictions);

  const summary = {
    benchmarkSlug: run.benchmarkSlug,
    benchmarkVersion: run.benchmarkVersion,
    modelId: run.modelId,
    split: run.split,
    runAt: run.runAt,
    metrics,
  };

  const timestamp = run.runAt.replaceAll(":", "-");
  const summaryPath = path.resolve(
    process.cwd(),
    `results/summaries/${timestamp}-${run.modelId.replaceAll(":", "__")}-${run.split}.json`,
  );
  await fs.mkdir(path.dirname(summaryPath), { recursive: true });
  await fs.writeFile(summaryPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  console.log(JSON.stringify(summary, null, 2));
  console.log(`Wrote score summary to ${summaryPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
