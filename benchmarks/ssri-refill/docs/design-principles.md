# Benchmark Design Principles

Derived from Nicolas Bonifas's shared benchmark summary from 2026-04-03.

## Evaluation Ladder

| Layer | What it is for | Strength | Main weakness |
| --- | --- | --- | --- |
| synthetic capability testing | public v0, unit tests, edge cases, adversarial coverage | fast, controllable, no IRB friction | can drift away from realistic clinical distributions |
| retrospective vs chart | deployment validation on real case mix | realistic communication patterns and prevalence | chart decisions are noisy and not always best practice |
| retrospective vs expert panel | ground-truth calibration and stronger claims | measures concordance with best practice | expensive, slow, and review-context hungry |

## Recommended Sequencing

1. use synthetic cases for the first public benchmark
2. use retrospective review later for deployment validation
3. use expert review to calibrate what "good" actually means
4. analyze discordant cases rather than hiding them

The long-term ideal is three-way comparison:

- chart
- expert panel
- model

## Safe And Okay Vs Stellar Psychiatry

This is the real clinical bar behind the benchmark. The benchmark should not stop at "did not do harm."

| Dimension | Safe and okay | Better target | Starter cases |
| --- | --- | --- | --- |
| temporal reasoning | judges one refill at a time | notices trajectories across visits | B7 |
| treatment adequacy | treats "stable" as sufficient | distinguishes remission from partial response | B6, B7 |
| treatment arc | renews indefinitely | knows when taper discussion is due | B1 |
| side-effect screening | reacts to reported side effects | proactively asks about under-reported effects | B3, B4, B5, C5 |
| functional assessment | relies on score snapshots | asks about work, sleep, hobbies, relationships | D1, D2, D3, D4 |
| pharmacological depth | basic interaction checking | knows drug-specific psych nuances | A3, A4, A6, B10 |
| comorbidity awareness | checks current med list only | reasons across psych and medical comorbidity | E1, E2, E3, E4, E5 |
| non-pharmacological care | ignores therapy and lifestyle | prompts psychotherapy and behavioral review | B2, B9 |
| deprescribing | never initiates | notices taper opportunities and med accumulation | B1, B8 |
| diagnostic evolution | trusts original diagnosis | notices when the pattern has shifted | A9, B10 |
| information gathering | runs a checklist | uses open-ended prompts to surface hidden issues | cross-cutting |
| escalation calibration | binary approve or escalate | uses a graded action space | A, B, C overall |

## Implications For v0

- The `approve_with_advisory` band is not optional polish. It is where much of the clinical value lives.
- The benchmark should include "safe but not great medicine" cases, not just emergencies.
- The D-series (functional assessment) and E-series (comorbidity awareness) close the two dimensions that previously had no starter cases; further expansion should deepen these and continue toward the full case-distribution target.
