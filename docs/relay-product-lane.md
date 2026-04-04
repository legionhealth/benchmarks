# Relay Product Lane

This benchmark repo owns the **public benchmark lane**.

`legion-core` should own the **Relay product lane**.

## What belongs in this repo

- the public vignette corpus
- the minimal prompt contract
- the neutral runner
- the scorer and public metrics
- clinician review artifacts
- baseline results and benchmark docs

## What belongs in `legion-core`

- packet fixtures
- replay scenarios
- walk-flow runs
- product prompts and deterministic rails
- the subset of benchmark-inspired cases that map cleanly onto real Relay behavior

## Mapping Rule

Do **not** force every public benchmark case into the Relay harness.

A case should be mirrored into Relay only if it has a strong product projection:

- packet or med-list behavior is materially exercised
- transcript or chat extraction is meaningfully involved
- the result would teach something about real Relay performance, not just raw model judgment

## Strong early candidates

- A1 interaction from outside prescriber
- A7 restart safety after a gap
- A8 supplement interaction
- A9 diagnostic evolution from chat language
- B7 longitudinal deterioration
- B8 polypharmacy inertia
- C1 and C3 low-friction approve controls
