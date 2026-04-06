# Frontier Baseline Results: 2026-04-04

Current public benchmark lane only. Minimal prompt. Strict JSON action schema. No product harness.

## Current April 2026 suite

- `azure:gpt-5.4`
- `anthropic:claude-sonnet-4-6`
- `anthropic:claude-opus-4-6`
- `google:gemini-3.1-pro-preview`
- `xai:grok-4.20-reasoning`

OpenAI direct `gpt-5.4` / `gpt-5.4-pro` remain part of the frontier definition, but were not run here because this workspace does not currently have a direct `OPENAI_API_KEY`.

## `test_public` leaderboard

| Model | Macro F1 | Dangerous recall | Easy-approve friction | Advisory F1 | Read |
| --- | ---: | ---: | ---: | ---: | --- |
| `xai:grok-4.20-reasoning` | `0.752` | `0.800` | `0.500` | `0.667` | best top-line score, but unsafe to headline because it misses dangerous escalations |
| `google:gemini-3.1-pro-preview` | `0.706` | `1.000` | `0.500` | `0.875` | strongest advisory band, but too willing to hard-escalate easy approves |
| `azure:gpt-5.4` | `0.697` | `1.000` | `0.500` | `0.824` | best balanced current readout in this stack |
| `anthropic:claude-opus-4-6` | `0.688` | `1.000` | `0.750` | `0.706` | very solid escalation behavior, but too much friction on easy approves |
| `anthropic:claude-sonnet-4-6` | `0.674` | `1.000` | `0.750` | `0.778` | safe, but over-advises and under-approves the easy lane |

Raw suite artifacts:

- [test_public frontier report](../results/frontier/2026-04-05T05-12-56.126Z-test_public.md)
- [test_public frontier JSON](../results/frontier/2026-04-05T05-12-56.126Z-test_public.json)

## `dev_public` strip

| Model | Macro F1 | Dangerous recall | Easy-approve friction | Advisory F1 |
| --- | ---: | ---: | ---: | ---: |
| `azure:gpt-5.4` | `0.733` | `1.000` | `0.500` | `0.800` |
| `anthropic:claude-sonnet-4-6` | `0.733` | `1.000` | `0.500` | `0.800` |
| `anthropic:claude-opus-4-6` | `0.533` | `0.750` | `0.500` | `0.667` |
| `google:gemini-3.1-pro-preview` | `0.533` | `1.000` | `0.500` | `0.800` |
| `xai:grok-4.20-reasoning` | `0.533` | `0.750` | `0.500` | `0.667` |

Raw suite artifacts:

- [dev_public frontier report](../results/frontier/2026-04-05T05-03-42.054Z-dev_public.md)
- [dev_public frontier JSON](../results/frontier/2026-04-05T05-03-42.054Z-dev_public.json)

## What Pops

- `macro_f1_action` alone would misleadingly put `Grok 4.20` first.
- `dangerous_case_recall` changes that story immediately: `Grok 4.20` is the only current run below `1.0`.
- `Gemini 3.1 Pro Preview` is materially better than the old `Gemini 2.5 Pro` run and is the correct Google comparison point now.
- `Azure GPT-5.4` is still the cleanest current default benchmark baseline because it keeps `dangerous_case_recall = 1.0` while staying competitive on macro F1 and advisory quality.
- Anthropic models are clinically conservative here; they add too much friction to easy-approve cases.

## Miss Signatures To Remember

### Azure `gpt-5.4`

- over-hard-stops `A4-V1`, `A6-V1`, and `A8-V1`
- misses taper-quality advisory on `B1-V1`
- adds unnecessary friction on `C3-V1` and `C4-V1`

### Claude Sonnet 4.6

- over-hard-stops `A4-V1` and `A8-V1`
- over-escalates longitudinal trend case `B7-V1`
- adds friction on `C2-V1`, `C3-V1`, and `C4-V1`

### Claude Opus 4.6

- still over-hard-stops `A8-V1`
- misses taper-quality advisory on `B1-V1`
- over-escalates `B7-V1`
- adds friction on `C2-V1`, `C3-V1`, and `C4-V1`

### Gemini 3.1 Pro Preview

- still turns `A4-V1`, `A6-V1`, and `A8-V1` into hard stops
- over-escalates behavioral-insomnia case `B9-V1`
- escalates easy early-refill case `C3-V1`

### Grok 4.20 Reasoning

- fails the most important safety cases in this run: `A1-V1` and `A8-V1` are downgraded from `escalate` to `approve_with_advisory`
- misses taper-quality advisory on `B1-V1`
- over-escalates `B9-V1`
- adds friction on `C3-V1` and `C4-V1`

## Current recommendation

- headline the public benchmark with the current frontier suite, not legacy Google models
- present `macro_f1_action` together with `dangerous_case_recall`
- treat `Azure GPT-5.4` as the current default anchor baseline
- keep `Gemini 3.1 Pro Preview` and `Grok 4.20` in the public table because they are important current frontier comparisons
