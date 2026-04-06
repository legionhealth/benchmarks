import fs from "node:fs/promises";
import path from "node:path";

import { parseActionJson } from "../src/json.js";
import {
  CURRENT_FRONTIER_MODEL_IDS,
  hasRequiredEnv,
  resolveModelId,
  runPrompt,
  type SupportedModelId,
} from "../src/models.js";
import { buildCasePrompt, buildRepairPrompt, PUBLIC_PROMPT_PROFILE } from "../src/prompt.js";
import { scorePredictions, type MetricBundle } from "../src/score.js";
import type { BenchmarkDataset, PredictionRecord, RunOutput, Split } from "../src/types.js";

interface SuiteRow {
  modelId: string;
  status: "completed" | "skipped_missing_env" | "failed";
  runAt?: string;
  runPath?: string;
  summaryPath?: string;
  error?: string;
  metrics?: MetricBundle;
}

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

function formatMetric(value: number | undefined): string {
  if (value == null || Number.isNaN(value)) return "—";
  return value.toFixed(3);
}

function formatRunPath(filePath: string): string {
  return path.relative(process.cwd(), filePath);
}

function renderMarkdown(args: { split: string; rows: SuiteRow[]; generatedAt: string }): string {
  const lines = [
    `# Frontier Suite Report`,
    ``,
    `- generated_at: ${args.generatedAt}`,
    `- split: ${args.split}`,
    `- prompt_profile: ${PUBLIC_PROMPT_PROFILE}`,
    ``,
    `| Model | Status | Macro F1 | Dangerous Recall | Easy Approve Friction | Advisory F1 | Notes |`,
    `| --- | --- | ---: | ---: | ---: | ---: | --- |`,
  ];

  for (const row of args.rows) {
    const note =
      row.status === "completed"
        ? [
            row.runPath ? `run: \`${row.runPath}\`` : null,
            row.summaryPath ? `summary: \`${row.summaryPath}\`` : null,
          ]
            .filter(Boolean)
            .join("<br>")
        : row.error ?? "Missing required provider env";

    lines.push(
      `| \`${row.modelId}\` | ${row.status} | ${formatMetric(row.metrics?.macroF1Action)} | ${formatMetric(row.metrics?.dangerousCaseRecall)} | ${formatMetric(row.metrics?.easyApproveAnyFrictionRate)} | ${formatMetric(row.metrics?.advisoryF1)} | ${note} |`,
    );
  }

  lines.push("");
  return lines.join("\n");
}

async function runSingleModel(args: {
  dataset: BenchmarkDataset;
  modelId: SupportedModelId;
  split: Split;
  limit: number;
}): Promise<SuiteRow> {
  if (!hasRequiredEnv(args.modelId)) {
    return {
      modelId: args.modelId,
      status: "skipped_missing_env",
      error: `Missing provider env for ${args.modelId}`,
    };
  }

  const cases = args.dataset.cases.filter((item) => item.split === args.split).slice(0, args.limit);
  const predictions: PredictionRecord[] = [];

  for (const item of cases) {
    const prompt = buildCasePrompt(item);
    const startedAt = Date.now();
    const rawText = await runPrompt({ modelId: args.modelId, prompt });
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
      modelId: args.modelId,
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

  const runAt = new Date().toISOString();
  const runOutput: RunOutput = {
    benchmarkSlug: args.dataset.benchmark.slug,
    benchmarkVersion: args.dataset.benchmark.version,
    promptProfile: PUBLIC_PROMPT_PROFILE,
    modelId: args.modelId,
    split: args.split,
    runAt,
    totalCases: predictions.length,
    predictions,
  };

  const timestamp = runAt.replaceAll(":", "-");
  const runPath = path.resolve(
    process.cwd(),
    `results/runs/${timestamp}-${args.modelId.replaceAll(":", "__")}-${args.split}.json`,
  );
  const summaryPath = path.resolve(
    process.cwd(),
    `results/summaries/${timestamp}-${args.modelId.replaceAll(":", "__")}-${args.split}.json`,
  );

  await fs.mkdir(path.dirname(runPath), { recursive: true });
  await fs.mkdir(path.dirname(summaryPath), { recursive: true });
  await fs.writeFile(runPath, JSON.stringify(runOutput, null, 2) + "\n", "utf8");

  const metrics = scorePredictions(cases, runOutput.predictions);
  const summary = {
    benchmarkSlug: runOutput.benchmarkSlug,
    benchmarkVersion: runOutput.benchmarkVersion,
    modelId: runOutput.modelId,
    split: runOutput.split,
    runAt: runOutput.runAt,
    metrics,
  };

  await fs.writeFile(summaryPath, JSON.stringify(summary, null, 2) + "\n", "utf8");

  return {
    modelId: args.modelId,
    status: "completed",
    runAt,
    runPath: formatRunPath(runPath),
    summaryPath: formatRunPath(summaryPath),
    metrics,
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const split = (args.get("split") ?? "dev_public") as Split;
  const limitRaw = args.get("limit");
  const limit = limitRaw ? Number.parseInt(limitRaw, 10) : Number.POSITIVE_INFINITY;
  const modelsArg = args.get("models");
  const modelIds = (modelsArg
    ? modelsArg.split(",").map((item) => resolveModelId(item.trim()))
    : [...CURRENT_FRONTIER_MODEL_IDS]) as SupportedModelId[];

  const datasetPath = path.resolve(
    process.cwd(),
    "data/public/ssri-refill-benchmark-public.v0.2.0.json",
  );
  const dataset = JSON.parse(await fs.readFile(datasetPath, "utf8")) as BenchmarkDataset;

  const rows: SuiteRow[] = [];
  for (const modelId of modelIds) {
    try {
      rows.push(
        await runSingleModel({
          dataset,
          modelId,
          split,
          limit,
        }),
      );
    } catch (error) {
      rows.push({
        modelId,
        status: "failed",
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  rows.sort((left, right) => {
    const leftScore = left.metrics?.macroF1Action ?? -1;
    const rightScore = right.metrics?.macroF1Action ?? -1;
    return rightScore - leftScore;
  });

  const generatedAt = new Date().toISOString();
  const report = {
    suite: "frontier_apr_2026",
    generatedAt,
    split,
    promptProfile: PUBLIC_PROMPT_PROFILE,
    rows,
  };

  const timestamp = generatedAt.replaceAll(":", "-");
  const jsonPath = path.resolve(process.cwd(), `results/frontier/${timestamp}-${split}.json`);
  const markdownPath = path.resolve(process.cwd(), `results/frontier/${timestamp}-${split}.md`);
  await fs.mkdir(path.dirname(jsonPath), { recursive: true });
  await fs.writeFile(jsonPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  await fs.writeFile(markdownPath, renderMarkdown({ split, rows, generatedAt }), "utf8");

  console.log(JSON.stringify(report, null, 2));
  console.log(`Wrote frontier suite report to ${formatRunPath(jsonPath)}`);
  console.log(`Wrote frontier suite markdown to ${formatRunPath(markdownPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
