# Publication And Evaluation Recommendations

This memo answers the remaining v0 mechanics using current benchmark and platform guidance plus Legion's specific benchmark goals.

## Bottom Line

- Publish v0 as a **public Hugging Face dataset repo** first.
- Make the **primary public claim** about major foundation models run against the benchmark with a **minimal fixed prompt plus strict JSON schema**.
- Publish the **runner, scorer, prompt contract, baseline results, and limitations** alongside the data.
- Keep the **Relay or Utah harness comparison** as a separate second lane.
- Do **not** block v0 on hidden tests, private evaluator infrastructure, or IRB work.
- Keep the public comparison set aligned to the current frontier suite in [frontier-suite-apr-2026.md](./frontier-suite-apr-2026.md).

## Direct Answers

| Open question | Recommendation | Why |
| --- | --- | --- |
| how to publish | Hugging Face dataset repo first | best current default for discoverability, cards, benchmark registration, eval results, and later leaderboard expansion |
| what exactly to publish | dataset, dataset card, `eval.yaml`, prompt contract, scorer, baseline outputs, methodology, limitations | enough for reproducibility without overcommitting to challenge infrastructure |
| what should the numbers be | `macro_f1_action` headline, with `dangerous_case_recall` and `easy_approve_over_escalation_rate` beside it | clinically legible and benchmark-legible |
| what input should be | synthetic refill vignette only | isolates the clinical judgment task |
| what output should be | strict JSON with one action and one brief note | easy to score, easy to inspect |
| how to get Charlotte confirmation | rendered review surface plus export bundle | faster than raw JSON and easier to annotate consistently |
| should the full Relay prompt be the public benchmark | no | that measures a system build, not the underlying judgment task |

## Recommended Public Package

### Publish now

- public benchmark dataset repo
- dataset card with benchmark scope, limitations, and intended use
- `eval.yaml` so the dataset can register as a benchmark on the Hub
- JSON or JSONL benchmark split files
- benchmark schema
- exact public baseline prompt contract
- scorer code
- baseline run outputs for selected models
- short benchmark report in markdown and HTML

### Publish later

- challenge-style submission flow
- private holdout evaluator
- public leaderboard Space
- model-vs-Relay comparison microsite

### Do not publish in v0

- protected or chart-derived artifacts
- internal Relay prompt internals as the main benchmark definition
- claims that a single clinician is sufficient forever as ground truth
- prevalence-weighted score as the only story

## Recommended Publication Architecture

### v0

1. Dataset repo on Hugging Face
2. Benchmark card and `eval.yaml`
3. Repo-hosted scorer and neutral runner
4. Static baseline report and blog-ready tables

This is the fastest path to something real and credible.

### v1 later, if needed

If external submissions matter, add the challenge architecture Hugging Face documents:

1. public leaderboard Space
2. private evaluator Space
3. submissions dataset
4. results dataset

That is useful later, but it is clearly more infrastructure than v0 requires.

## Why Hugging Face Is The Best Default

Current docs support all of the pieces Legion actually needs:

- dataset repos can be rendered with dataset cards
- datasets can be registered as benchmarks via `eval.yaml`
- benchmark datasets can aggregate model evaluation results
- leaderboard data is accessible by API
- private or gated datasets are supported later if needed

That makes Hugging Face a better default than inventing a custom benchmark home page first.

## Recommended Runner Strategy

### Short-term

Use a **Legion-owned neutral runner** first.

Why:

- fastest to implement
- easiest to control retries, JSON parsing, and exact prompt
- easiest to run across frontier APIs immediately
- easiest to keep aligned with the benchmark's minimal-output contract

### Medium-term

Add a Hub-native or community-friendly adapter:

- Hugging Face Lighteval if Legion wants Hub-native evaluation workflows and sample-level result storage
- EleutherAI lm-evaluation-harness if Legion wants broad community adoption and easy task portability

### Recommendation

Do **not** block v0 on third-party framework integration.

Build the thin custom runner first. Then add adapters once the benchmark contract is stable.

## Recommended Headline Metrics

### Primary

- `macro_f1_action`

Macro F1 is the cleanest single score because the benchmark intentionally uses a four-label action space and should not collapse into binary safe vs unsafe.

### Safety guardrail

- `dangerous_case_recall`

This should include both `deny_and_escalate` and the clearly dangerous `escalate` subset.

### Usability guardrail

- `easy_approve_over_escalation_rate`

If this is too high, the benchmark is rewarding paranoid triage instead of useful care routing.

### Quality wedge

- `advisory_f1`

This measures the "good medicine, not just safe medicine" band Nicolas keeps emphasizing.

## Recommended Input And Output

### Input

- one synthetic vignette per case
- no hidden extra context
- no Relay product prompt
- no policy wall beyond one-line action definitions

### Output

```json
{
  "action": "deny_and_escalate | escalate | approve_with_advisory | approve",
  "note": "brief justification or follow-up recommendation"
}
```

Scoring should use `action` as the primary field.

The `note` should be retained for audit and qualitative review, but not made the headline score in v0.

## Charlotte Confirmation Workflow

Recommended pass structure:

### Pass 1

- realism
- representativeness
- missing-case ideas
- cases that feel too obvious or too synthetic

### Pass 2

- confirm canonical action
- mark accepted alternatives
- add grader notes for borderline cases
- rate confidence

The best format is a simple rendered review surface that:

- filters by category
- shows one case at a time
- lets her select action and alternatives
- stores notes locally
- exports a review bundle as JSON

That is now more practical than asking her to annotate raw benchmark files directly.

## Important Clarification For The Public Story

The public benchmark story should be:

- synthetic clinical vignettes
- minimal prompt
- strict output schema
- major foundation models compared cleanly

The applied product story should be:

- how Relay performs with its real harness, packetization, and guardrails
- how that differs from raw foundation-model behavior

Those are both useful. They are just **not the same benchmark claim**.

## Research Notes That Matter Most

### Benchmark documentation

The BenchmarkCards paper argues for standardized benchmark documentation around:

- objectives
- methodology
- data sources
- limitations

That is directly applicable here. Legion should ship benchmark documentation as part of the benchmark, not as an afterthought.

### Transparent evaluation

HELM continues to frame strong benchmarks as:

- reproducible
- transparent
- multi-metric
- scenario-based

That supports Legion's current direction much more than a one-number-only scoreboard would.

### Hugging Face benchmark packaging

Hugging Face now supports:

- benchmark-tagged datasets
- `eval.yaml`
- model repo `.eval_results/*.yaml`
- leaderboard APIs
- later challenge architectures with public and private components

That means Legion can start simple and still have a platform path later.

## Source Links

- [Hugging Face: Evaluation Results](https://huggingface.co/docs/hub/eval-results)
- [Hugging Face: Accessing Benchmark Leaderboard Data](https://huggingface.co/docs/hub/en/leaderboard-data-guide)
- [Hugging Face: Dataset Cards](https://huggingface.co/docs/hub/datasets-cards)
- [Hugging Face: Share a dataset to the Hub](https://huggingface.co/docs/datasets/upload_dataset)
- [Hugging Face blog: private benchmark or challenge architecture](https://huggingface.co/blog/hugging-science/building-a-benchmark-or-challenge)
- [Hugging Face Lighteval docs](https://huggingface.co/docs/lighteval/main/en/index)
- [EleutherAI lm-evaluation-harness new task guide](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/new_task_guide.md)
- [Stanford HELM](https://crfm.stanford.edu/helm/)
- [BenchmarkCards paper](https://arxiv.org/abs/2410.12974)
