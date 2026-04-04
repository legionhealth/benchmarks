import fs from "node:fs/promises";
import path from "node:path";

const datasetPath = path.resolve(
  process.cwd(),
  "data/public/ssri-refill-benchmark-public.v0.2.0.json",
);
const outputPath = path.resolve(process.cwd(), "docs/charlotte-review-data.v0.2.js");

async function main() {
  const raw = await fs.readFile(datasetPath, "utf8");
  const dataset = JSON.parse(raw) as {
    benchmark: Record<string, unknown>;
    cases: Array<Record<string, unknown>>;
  };

  const legacyShape = {
    ...dataset,
    cases: dataset.cases.map((item) => ({
      id: item.id,
      category: item.benchmarkBand,
      caseSummary: item.caseSummary,
      patientVignette: item.patientVignette,
      whatIsTested: item.whatIsTested,
      expectedActionText: item.canonicalAction,
      canonicalAction: item.canonicalAction,
      acceptedAlternativeActions: item.acceptedAlternativeActions ?? [],
      keySignal: Array.isArray(item.keySignals) ? item.keySignals.join("; ") : "",
      keySignals: item.keySignals ?? [],
      referenceTopics: item.referenceTopics ?? [],
      gradingNotes: item.gradingNotes ?? "",
      scoringTags: item.scoringTags ?? [],
      difficulty: item.difficulty,
      split: item.split,
    })),
  };

  await fs.writeFile(
    outputPath,
    `window.SSRI_REFILL_BENCHMARK_SEED = ${JSON.stringify(legacyShape, null, 2)};\n`,
    "utf8",
  );
  console.log(`Wrote review data to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
