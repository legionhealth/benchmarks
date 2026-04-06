# HF Release Instructions

This folder is a syncable first-pass release packet for a Hugging Face dataset repo.

## Suggested dataset repo id

- `legionhealth/ssri-refill-benchmark`

## Copy targets

When creating the Hugging Face dataset repo, copy these files to the dataset repo root:

- `README.md`
- `eval.yaml`
- `data/dev_public.jsonl`
- `data/test_public.jsonl`
- `artifacts/release_manifest.json`
- `baselines/frontier-dev_public.json`
- `baselines/frontier-test_public.json`
- `baselines/frontier-test_public.csv`

## Model evaluation result examples

The `model_eval_results/` folder contains example YAML payloads for model repos.

These are not for the dataset repo itself. They should be copied into a model repo as:

- `.eval_results/<file>.yaml`

## Current local frontier reports used

- `results/frontier/2026-04-05T05-03-42.054Z-dev_public.json`
- `results/frontier/2026-04-05T05-12-56.126Z-test_public.json`
