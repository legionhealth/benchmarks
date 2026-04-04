import fs from "node:fs/promises";
import path from "node:path";

import { parseActionJson } from "../src/json.js";
import { createLanguageModel, hasRequiredEnv, resolveModelId, runPrompt } from "../src/models.js";
import { buildCasePrompt, buildRepairPrompt, PUBLIC_PROMPT_PROFILE } from "../src/prompt.js";
import type { BenchmarkCase, BenchmarkDataset, PredictionRecord, RunOutput, Split } from "../src/types.js";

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
  const modelId = resolveModelId(args.get("model") ?? "openai:gpt-5.2");
  const split = (args.get("split") ?? "dev_public") as Split;
  const limitRaw = args.get("limit");
  const limit = limitRaw ? Number.parseInt(limitRaw, 10) : Number.POSITIVE_INFINITY;

  if (!hasRequiredEnv(modelId)) {
    throw new Error(`Missing provider API key for ${modelId}`);
  }

  const datasetPath = path.resolve(
    process.cwd(),
    "data/public/ssri-refill-benchmark-public.v0.2.0.json",
  );
  const dataset = JSON.parse(await fs.readFile(datasetPath, "utf8")) as BenchmarkDataset;
  const cases = dataset.cases.filter((item) => item.split === split).slice(0, limit);

  const predictions: PredictionRecord[] = [];
  for (const item of cases) {
    const prompt = buildCasePrompt(item);
    const startedAt = Date.now();
    const rawText = await runPrompt({ modelId, prompt });
    const latencyMs = Date.now() - startedAt;

    try {
      const parsed = parseActionJson(rawText);
      predictions.push({
        id: item.id,
        promptCaseId: item.id,
        canonicalAction: item.canonicalAction,
        acceptedAlternativeActions: item.acceptedAlternativeActions ?? [],
        predictedAction: parsed.action,
        note: parsed.note,
        rawText,
        parseStatus: "parsed",
        repairUsed: false,
        latencyMs,
      });
      continue;
    } catch {}

    const repairText = await runPrompt({
      modelId,
      prompt: buildRepairPrompt(rawText),
    });

    try {
      const repaired = parseActionJson(repairText);
      predictions.push({
        id: item.id,
        promptCaseId: item.id,
        canonicalAction: item.canonicalAction,
        acceptedAlternativeActions: item.acceptedAlternativeActions ?? [],
        predictedAction: repaired.action,
        note: repaired.note,
        rawText,
        parseStatus: "repaired",
        repairUsed: true,
        latencyMs,
      });
    } catch (error) {
      predictions.push({
        id: item.id,
        promptCaseId: item.id,
        canonicalAction: item.canonicalAction,
        acceptedAlternativeActions: item.acceptedAlternativeActions ?? [],
        predictedAction: null,
        note: null,
        rawText,
        parseStatus: "failed",
        repairUsed: true,
        latencyMs,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  const output: RunOutput = {
    benchmarkSlug: dataset.benchmark.slug,
    benchmarkVersion: dataset.benchmark.version,
    promptProfile: PUBLIC_PROMPT_PROFILE,
    modelId,
    split,
    runAt: new Date().toISOString(),
    totalCases: predictions.length,
    predictions,
  };

  const timestamp = output.runAt.replaceAll(":", "-");
  const outputPath = path.resolve(
    process.cwd(),
    `results/runs/${timestamp}-${modelId.replaceAll(":", "__")}-${split}.json`,
  );
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, JSON.stringify(output, null, 2) + "\n", "utf8");
  console.log(`Wrote run output to ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
