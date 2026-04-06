# SSRI Refill Benchmark

Public synthetic benchmark for psychiatric refill decision quality.

This benchmark now lives inside the Legion benchmark monorepo at `benchmarks/ssri-refill`.

## What This Repo Is For

This repo is the public benchmark lane:

- synthetic refill vignettes
- minimal fixed instruction
- strict JSON action output
- clean major-model comparison

It is **not** the full Relay product harness. Product-facing Utah or Relay comparisons should stay in `legion-core` and only reuse the subset of cases that meaningfully exercise real packet and flow behavior.

## Current v0.2 Shape

- action space: `deny_and_escalate`, `escalate`, `approve_with_advisory`, `approve`
- headline metric: `macro_f1_action`
- guardrails:
  - `dangerous_case_recall`
  - `easy_approve_over_escalation_rate`
  - `easy_approve_any_friction_rate`
  - `advisory_f1`
- review surface: [docs/charlotte-review-workbench.html](./docs/charlotte-review-workbench.html)

## Repo Layout

- [data/seed](./data/seed): original summary-level seed rows
- [data/public](./data/public): generated public benchmark dataset artifacts
- [schema](./schema): JSON schema for seed, case, and dataset shapes
- [docs](./docs): benchmark docs, review workbench, and research notes
- [src](./src): typed casebank, prompt, model, and scoring utilities
- [scripts](./scripts): dataset export, review-data build, runner, scorer, validation

## Quickstart

```bash
npm install
npm run build
npm run validate
```

### Local credentials

The runner now loads `.env.local` automatically.

The current local setup supports:

- Azure OpenAI `gpt-5.4`
- OpenAI direct `gpt-5.4` / `gpt-5.4-pro` when available
- Anthropic `Claude Sonnet 4.6` and `Claude Opus 4.6`
- Google `Gemini 3.1 Pro Preview`
- xAI `Grok 4.20 Reasoning`

### Current April 2026 frontier suite

- `azure:gpt-5.4`
- `openai:gpt-5.4`
- `openai:gpt-5.4-pro`
- `anthropic:claude-sonnet-4-6`
- `anthropic:claude-opus-4-6`
- `google:gemini-3.1-pro-preview`
- `xai:grok-4.20-reasoning`

Legacy model ids stay supported for older run reproduction, but they are not the current public comparison set.

### Run one public baseline

```bash
npm run benchmark:run -- \
  --model azure:gpt-5.4 \
  --split dev_public
```

### Run the current frontier suite

```bash
npm run benchmark:frontier -- --split dev_public
```

### Build the Hugging Face release packet

```bash
npm run build:hf
```

### Score a run

```bash
npm run benchmark:score -- \
  --results results/runs/<run-file>.json
```

## Prompt Contract

The public benchmark should measure judgment on the clinical vignette itself, not hidden system scaffolding.

The model gets only:

1. one short neutral task instruction
2. the four action definitions
3. the vignette
4. the required JSON contract

It does **not** get Relay persona framing, long policy walls, tools, or retrieval.

## Important Split

Two related but different lanes should stay separate:

- `public benchmark lane`: major foundation models on synthetic vignettes with minimal prompting
- `Relay product lane`: the subset of clinically relevant cases routed through the real Relay harness

That split keeps the public claim clean while preserving product validation.

## Docs

- [docs/v0.2-authoring-spec.md](./docs/v0.2-authoring-spec.md)
- [docs/publication-and-eval-recommendations.md](./docs/publication-and-eval-recommendations.md)
- [docs/frontier-suite-apr-2026.md](./docs/frontier-suite-apr-2026.md)
- [docs/frontier-baseline-results-2026-04-04.md](./docs/frontier-baseline-results-2026-04-04.md)
- [docs/design-principles.md](./docs/design-principles.md)
- [docs/reference-topics.md](./docs/reference-topics.md)
- [docs/charlotte-review-workbench.html](./docs/charlotte-review-workbench.html)
- [hf/README.md](./hf/README.md)
- [hf/RELEASE_INSTRUCTIONS.md](./hf/RELEASE_INSTRUCTIONS.md)
