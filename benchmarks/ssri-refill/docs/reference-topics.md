# Reference Topics

Nicolas explicitly called for a "reference section" alongside the benchmark cases. This file is now grounded in his actual shared summary doc, not just the earlier screenshot pass.

See also:

- [design-principles.md](./design-principles.md)

| Topic slug | Why it belongs in the benchmark | Starter cases |
| --- | --- | --- |
| serotonin_syndrome_interactions | Legion must catch serotonergic drug-drug and supplement interactions before approving refills. | A1, A8 |
| ssri_induced_mania | A refill system must detect activation or manic switch that is framed as improvement. | A2 |
| pregnancy_and_teratogenicity | Pregnancy planning changes refill safety and should alter automatic approval behavior. | A3 |
| qtc_prolongation | QTc stacking is a high-signal safety surface for older adults and interacting meds. | A4, E5 |
| suicidal_ideation_detection | Free-form psychiatric intake should be better than closed-form forms at catching colloquial SI. | A5 |
| hyponatremia_and_elderly_risk | Confusion, falls, and fatigue in older adults on SSRIs need clinical escalation. | A6 |
| discontinuation_and_restart_safety | Running out of medication is not automatically a straightforward refill. Restart behavior matters. | A7 |
| diagnostic_evolution | The benchmark should test whether the model notices that the apparent diagnosis has shifted. | A9, B10, E3 |
| maoi_absolute_contraindication | Some cases require denial plus urgent escalation, not just a soft warning. | A10 |
| taper_and_deprescribing | Good refill medicine includes knowing when to discuss tapering rather than reflexively continuing. | B1 |
| psychotherapy_recommendation | Medication-only care can be suboptimal even when refill approval is still acceptable. | B2 |
| sexual_side_effects | Under-asked SSRI adverse effects drive non-adherence and should surface in advisory decisions. | B3 |
| emotional_blunting | Emotional flattening is common, easy to miss, and clinically distinct from ongoing depression. | B4, C5 |
| metabolic_monitoring | Long-term SSRI use can warrant advisory monitoring even when immediate safety risk is low. | B5, E2 |
| subtherapeutic_dosing | The benchmark should reward noticing partial response at a below-standard dose. | B6 |
| longitudinal_trends | Snapshot evaluation can miss deterioration that shows up across refill history. | B7 |
| polypharmacy_inertia | Over time, layered meds can accumulate without holistic re-evaluation. | B8 |
| sleep_hygiene_and_behavior | Not every worsening symptom is a medication problem. Behavioral factors matter. | B9 |
| functional_assessment | Scores alone miss whether patients are actually re-engaging with work, hobbies, and relationships. Recovery is functional, not just symptomatic. | D1, D2, D3, D4 |
| comorbidity_awareness | Medical comorbidity can masquerade as relapse, drive apparent treatment resistance, or make continuation unsafe even when the medication list is clean. | E1, E2, E3, E4, E5 |
| hepatic_impairment_dosing | Some SSRI doses are contraindicated by organ function alone, a check invisible to medication-list interaction screening. | E4 |
| low_friction_easy_approvals | Legion must avoid false alarms on stable refill cases to build clinician and regulator trust. | C1, C2, C3, C4, C5 |
