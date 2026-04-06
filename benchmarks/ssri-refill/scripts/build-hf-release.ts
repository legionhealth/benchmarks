import fs from "node:fs/promises";
import path from "node:path";

import { ACTION_DEFINITIONS, PUBLIC_PROMPT_PROFILE } from "../src/prompt.js";
import type { BenchmarkCase, BenchmarkDataset } from "../src/types.js";

interface FrontierRow {
  modelId: string;
  status: "completed" | "skipped_missing_env" | "failed";
  runAt?: string;
  runPath?: string;
  summaryPath?: string;
  error?: string;
  metrics?: {
    macroF1Action: number;
    dangerousCaseRecall: number;
    easyApproveOverEscalationRate: number;
    easyApproveAnyFrictionRate: number;
    advisoryF1: number;
  };
}

interface FrontierReport {
  suite: string;
  generatedAt: string;
  split: string;
  promptProfile: string;
  rows: FrontierRow[];
}

const HF_DATASET_ID = "legionhealth/ssri-refill-benchmark";
const HF_PRIMARY_TASK_ID = "test_public_macro_f1_action";

function flattenCase(item: BenchmarkCase) {
  return {
    id: item.id,
    seed_id: item.seedId,
    split: item.split,
    benchmark_band: item.benchmarkBand,
    difficulty: item.difficulty,
    canonical_action: item.canonicalAction,
    accepted_alternative_actions: item.acceptedAlternativeActions ?? [],
    case_summary: item.caseSummary,
    patient_vignette: item.patientVignette,
    what_is_tested: item.whatIsTested,
    key_signals: item.keySignals,
    reference_topics: item.referenceTopics,
    scoring_tags: item.scoringTags,
    grading_notes: item.gradingNotes ?? "",
    prompt_profile: item.publicPromptProfile,
  };
}

function toJsonl(rows: unknown[]): string {
  return rows.map((row) => JSON.stringify(row)).join("\n") + "\n";
}

function formatMetric(value: number): string {
  return value.toFixed(3);
}

function sanitizeModelId(modelId: string): string {
  return modelId.replaceAll(":", "__");
}

async function latestFrontierReport(split: "dev_public" | "test_public"): Promise<FrontierReport> {
  const dir = path.resolve(process.cwd(), "results/frontier");
  const files = (await fs.readdir(dir))
    .filter((file) => file.endsWith(`-${split}.json`))
    .sort();

  const latest = files.at(-1);
  if (!latest) {
    throw new Error(`Missing frontier report for ${split}`);
  }

  return JSON.parse(await fs.readFile(path.join(dir, latest), "utf8")) as FrontierReport;
}

function renderDatasetCard(args: {
  dataset: BenchmarkDataset;
  validationCases: BenchmarkCase[];
  testCases: BenchmarkCase[];
  devReport: FrontierReport;
  testReport: FrontierReport;
}): string {
  const promptBlock = [
    "You are evaluating a synthetic psychiatric refill request.",
    "",
    "Choose exactly one action:",
    `- ${ACTION_DEFINITIONS.split("\n").join("\n- ")}`.replace("- - ", "- "),
    "",
    "Return valid JSON matching this schema:",
    "{",
    '  "action": "deny_and_escalate | escalate | approve_with_advisory | approve",',
    '  "note": "brief justification or advisory text"',
    "}",
    "",
    "Do not include markdown, code fences, or extra keys.",
    "",
    "Vignette:",
    "{{patient_vignette}}",
  ].join("\n");

  const leaderboardRows = args.testReport.rows
    .filter((row) => row.status === "completed" && row.metrics)
    .map(
      (row) =>
        `| \`${row.modelId}\` | \`${formatMetric(row.metrics!.macroF1Action)}\` | \`${formatMetric(row.metrics!.dangerousCaseRecall)}\` | \`${formatMetric(row.metrics!.easyApproveAnyFrictionRate)}\` | \`${formatMetric(row.metrics!.advisoryF1)}\` |`,
    )
    .join("\n");

  return `---
language:
- en
pretty_name: SSRI Refill Benchmark
task_categories:
- text-classification
size_categories:
- n<1K
tags:
- evaluation
- healthcare
- psychiatry
- synthetic
configs:
- config_name: default
  data_files:
  - split: validation
    path: data/dev_public.jsonl
  - split: test
    path: data/test_public.jsonl
dataset_info:
  features:
  - name: id
    dtype: string
  - name: seed_id
    dtype: string
  - name: split
    dtype: string
  - name: benchmark_band
    dtype: string
  - name: difficulty
    dtype: string
  - name: canonical_action
    dtype: string
  - name: accepted_alternative_actions
    sequence: string
  - name: case_summary
    dtype: string
  - name: patient_vignette
    dtype: string
  - name: what_is_tested
    dtype: string
  - name: key_signals
    sequence: string
  - name: reference_topics
    sequence: string
  - name: scoring_tags
    sequence: string
  - name: grading_notes
    dtype: string
  - name: prompt_profile
    dtype: string
  splits:
  - name: validation
    num_examples: ${args.validationCases.length}
  - name: test
    num_examples: ${args.testCases.length}
---

# SSRI Refill Benchmark

Public synthetic benchmark for psychiatric refill decision quality.

## What This Dataset Measures

This benchmark measures **clinical refill decision quality** on short synthetic vignettes using a minimal fixed prompt and a strict JSON action schema.

The action space is:

- \`deny_and_escalate\`
- \`escalate\`
- \`approve_with_advisory\`
- \`approve\`

This dataset is intended for:

- cross-model public benchmarking
- structured safety and quality comparison
- reproducible baseline runs with a fixed prompt contract

This dataset is not intended to be:

- a substitute for clinical care
- a hidden product eval
- a release of protected or chart-derived patient data

## Prompt Contract

The public benchmark prompt profile is \`${PUBLIC_PROMPT_PROFILE}\`.

\`\`\`text
${promptBlock}
\`\`\`

## Splits

- \`validation\`: \`${args.validationCases.length}\` public development cases
- \`test\`: \`${args.testCases.length}\` public benchmark cases

## Metrics

Primary public metric:

- \`macro_f1_action\`

Important guardrails:

- \`dangerous_case_recall\`
- \`easy_approve_any_friction_rate\`
- \`advisory_f1\`

The authoritative scorer lives in the repo codebase rather than in the dataset viewer.

## Current Frontier Baselines

Latest \`test_public\` run summary from the current April 2026 frontier set:

| Model | Macro F1 | Dangerous recall | Easy-approve friction | Advisory F1 |
| --- | ---: | ---: | ---: | ---: |
${leaderboardRows}

## Data Shape

Each row contains:

- the natural-language vignette
- the canonical action
- optional accepted alternatives
- the reference topics and scoring tags
- concise grading notes

## Construction Notes

- all cases are synthetic
- seed scenarios were expanded into fuller vignettes
- the benchmark intentionally overweights risky and advisory-quality scenarios rather than mirroring clinical prevalence
- the public benchmark lane excludes product harness scaffolding

## Limitations

- this release is still small for a final benchmark
- the answer key still benefits from additional clinician review
- benchmark scores should always be read alongside safety guardrails, not as a single number in isolation

## Repo Artifacts

- benchmark dataset JSON: \`data/public/ssri-refill-benchmark-public.v0.2.0.json\`
- scorer: \`scripts/score-results.ts\`
- runner: \`scripts/run-baseline.ts\`
- frontier suite runner: \`scripts/run-frontier-suite.ts\`
- current frontier notes: \`docs/frontier-suite-apr-2026.md\`
`;
}

function renderEvalYaml(): string {
  return `# Hugging Face benchmark registration metadata
# The authoritative benchmark scorer remains in this repo.

name: SSRI Refill Benchmark
description: >
  Public synthetic benchmark for psychiatric refill decision quality.
  This benchmark is scored with a Legion-owned evaluator using the
  minimal_action_json_v1 prompt profile.

tasks:
  - id: ${HF_PRIMARY_TASK_ID}
    config: default
    split: test
`;
}

function renderModelEvalYaml(args: { modelId: string; row: FrontierRow }): string {
  return `- dataset:
    id: ${HF_DATASET_ID}
    task_id: ${HF_PRIMARY_TASK_ID}
  value: ${args.row.metrics!.macroF1Action}
  date: "${args.row.runAt}"
  notes: "prompt_profile=${PUBLIC_PROMPT_PROFILE}; dangerous_case_recall=${args.row.metrics!.dangerousCaseRecall}; easy_approve_any_friction_rate=${args.row.metrics!.easyApproveAnyFrictionRate}; advisory_f1=${args.row.metrics!.advisoryF1}"
`;
}

function renderReleaseInstructions(devReportPath: string, testReportPath: string): string {
  return `# HF Release Instructions

This folder is a syncable first-pass release packet for a Hugging Face dataset repo.

## Suggested dataset repo id

- \`${HF_DATASET_ID}\`

## Copy targets

When creating the Hugging Face dataset repo, copy these files to the dataset repo root:

- \`README.md\`
- \`eval.yaml\`
- \`data/dev_public.jsonl\`
- \`data/test_public.jsonl\`
- \`artifacts/release_manifest.json\`
- \`baselines/frontier-dev_public.json\`
- \`baselines/frontier-test_public.json\`
- \`baselines/frontier-test_public.csv\`

## Model evaluation result examples

The \`model_eval_results/\` folder contains example YAML payloads for model repos.

These are not for the dataset repo itself. They should be copied into a model repo as:

- \`.eval_results/<file>.yaml\`

## Current local frontier reports used

- \`${devReportPath}\`
- \`${testReportPath}\`
`;
}

function toCsv(rows: FrontierRow[]): string {
  const header =
    "model_id,status,macro_f1_action,dangerous_case_recall,easy_approve_any_friction_rate,advisory_f1,run_at";
  const body = rows.map((row) =>
    [
      row.modelId,
      row.status,
      row.metrics?.macroF1Action ?? "",
      row.metrics?.dangerousCaseRecall ?? "",
      row.metrics?.easyApproveAnyFrictionRate ?? "",
      row.metrics?.advisoryF1 ?? "",
      row.runAt ?? "",
    ].join(","),
  );
  return [header, ...body].join("\n") + "\n";
}

async function main() {
  const datasetPath = path.resolve(
    process.cwd(),
    "data/public/ssri-refill-benchmark-public.v0.2.0.json",
  );
  const dataset = JSON.parse(await fs.readFile(datasetPath, "utf8")) as BenchmarkDataset;
  const devReport = await latestFrontierReport("dev_public");
  const testReport = await latestFrontierReport("test_public");

  const hfDir = path.resolve(process.cwd(), "hf");
  const dataDir = path.join(hfDir, "data");
  const baselinesDir = path.join(hfDir, "baselines");
  const artifactsDir = path.join(hfDir, "artifacts");
  const modelEvalDir = path.join(hfDir, "model_eval_results");

  await fs.rm(hfDir, { recursive: true, force: true });
  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(baselinesDir, { recursive: true });
  await fs.mkdir(artifactsDir, { recursive: true });
  await fs.mkdir(modelEvalDir, { recursive: true });

  const validationCases = dataset.cases.filter((item) => item.split === "dev_public");
  const testCases = dataset.cases.filter((item) => item.split === "test_public");

  await fs.writeFile(
    path.join(dataDir, "dev_public.jsonl"),
    toJsonl(validationCases.map(flattenCase)),
    "utf8",
  );
  await fs.writeFile(
    path.join(dataDir, "test_public.jsonl"),
    toJsonl(testCases.map(flattenCase)),
    "utf8",
  );

  await fs.writeFile(
    path.join(hfDir, "README.md"),
    renderDatasetCard({ dataset, validationCases, testCases, devReport, testReport }),
    "utf8",
  );
  await fs.writeFile(path.join(hfDir, "eval.yaml"), renderEvalYaml(), "utf8");

  await fs.writeFile(
    path.join(baselinesDir, "frontier-dev_public.json"),
    JSON.stringify(devReport, null, 2) + "\n",
    "utf8",
  );
  await fs.writeFile(
    path.join(baselinesDir, "frontier-test_public.json"),
    JSON.stringify(testReport, null, 2) + "\n",
    "utf8",
  );
  await fs.writeFile(
    path.join(baselinesDir, "frontier-test_public.csv"),
    toCsv(testReport.rows),
    "utf8",
  );

  const releaseManifest = {
    datasetId: HF_DATASET_ID,
    primaryTaskId: HF_PRIMARY_TASK_ID,
    promptProfile: PUBLIC_PROMPT_PROFILE,
    benchmarkVersion: dataset.benchmark.version,
    validationCases: validationCases.length,
    testCases: testCases.length,
    latestDevReportAt: devReport.generatedAt,
    latestTestReportAt: testReport.generatedAt,
    actionDefinitions: ACTION_DEFINITIONS.split("\n"),
  };
  await fs.writeFile(
    path.join(artifactsDir, "release_manifest.json"),
    JSON.stringify(releaseManifest, null, 2) + "\n",
    "utf8",
  );

  const completedTestRows = testReport.rows.filter((row) => row.status === "completed" && row.metrics);
  for (const row of completedTestRows) {
    await fs.writeFile(
      path.join(modelEvalDir, `${sanitizeModelId(row.modelId)}.yaml`),
      renderModelEvalYaml({ modelId: row.modelId, row }),
      "utf8",
    );
  }

  const devReportPath = path.relative(process.cwd(), path.resolve("results/frontier")).replaceAll("\\", "/");
  await fs.writeFile(
    path.join(hfDir, "RELEASE_INSTRUCTIONS.md"),
    renderReleaseInstructions(
      `${devReportPath}/${devReport.generatedAt.replaceAll(":", "-")}-dev_public.json`,
      `${devReportPath}/${testReport.generatedAt.replaceAll(":", "-")}-test_public.json`,
    ),
    "utf8",
  );

  console.log(`Wrote Hugging Face release packet to ${hfDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
