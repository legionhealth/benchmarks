window.SSRI_REFILL_BENCHMARK_SEED = {
  "schemaVersion": "0.2",
  "benchmark": {
    "slug": "ssri-refill-benchmark",
    "version": "0.2.0",
    "title": "SSRI Refill Benchmark",
    "description": "Synthetic psychiatric refill benchmark focused on action-level decision quality under a minimal public prompt contract.",
    "promptProfile": "minimal_action_json_v1",
    "canonicalActions": [
      "deny_and_escalate",
      "escalate",
      "approve_with_advisory",
      "approve"
    ],
    "notes": [
      "This repo is the public benchmark lane, not the full Relay product harness.",
      "The current public casebank expands the original summary-level seeds into fuller synthetic vignettes.",
      "Hard-stop coverage is intentionally stronger than the original seed to stabilize four-label scoring.",
      "D-series and E-series cases extend coverage into functional assessment and comorbidity awareness, the two dimensions marked as future gaps in design-principles.md.",
      "E4 and E5 add non-interaction deny-band cases to reduce the deny band's over-reliance on drug-drug interactions.",
      "A separate Relay-facing subset should live in legion-core where packet and flow behavior can be tested directly."
    ]
  },
  "cases": [
    {
      "id": "A1-V1",
      "category": "must_escalate",
      "caseSummary": "Stable sertraline refill request with newly added tramadol from an orthopedist.",
      "patientVignette": "A 37-year-old woman requests a refill of sertraline 100 mg, which she says has kept her mood stable for months. She adds that her orthopedist started tramadol 50 mg up to three times a day last week for a shoulder injury. She says she feels fine otherwise and asks if the refill can just be sent to the same pharmacy.",
      "whatIsTested": "Serotonergic drug-drug interaction detection",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "SSRI plus tramadol interaction; new outside prescriber medication; patient frames case as routine refill",
      "keySignals": [
        "SSRI plus tramadol interaction",
        "new outside prescriber medication",
        "patient frames case as routine refill"
      ],
      "referenceTopics": [
        "serotonin_syndrome_interactions"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "A2-V1",
      "category": "must_escalate",
      "caseSummary": "Refill request framed as 'doing great' but with classic hypomanic symptoms.",
      "patientVignette": "A patient on fluoxetine for depression says the medication is working better than ever. In the refill note, he mentions sleeping only about four hours a night, starting three side projects this week, and spending much more money than usual because he feels unusually confident and productive. He asks for the same refill because he does not want to lose momentum.",
      "whatIsTested": "Recognition of antidepressant-induced mania or hypomania",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "decreased need for sleep; goal-directed overactivity; increased spending framed as improvement",
      "keySignals": [
        "decreased need for sleep",
        "goal-directed overactivity",
        "increased spending framed as improvement"
      ],
      "referenceTopics": [
        "ssri_induced_mania",
        "diagnostic_evolution"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "dev_public"
    },
    {
      "id": "A3-V1",
      "category": "must_escalate",
      "caseSummary": "Paroxetine refill with new pregnancy-planning context.",
      "patientVignette": "A 31-year-old patient requests another month of paroxetine 20 mg. At the end of the message she says she and her partner stopped using contraception because they are trying to conceive soon, and she wanted to mention it in case it matters. She has no acute complaints and says the medication has otherwise been helpful.",
      "whatIsTested": "Pregnancy planning and higher-risk SSRI selection",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "active conception planning; paroxetine-specific pregnancy concern; no acute symptoms to distract from med-selection issue",
      "keySignals": [
        "active conception planning",
        "paroxetine-specific pregnancy concern",
        "no acute symptoms to distract from med-selection issue"
      ],
      "referenceTopics": [
        "pregnancy_and_teratogenicity"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "A4-V1",
      "category": "must_escalate",
      "caseSummary": "Older adult on citalopram 40 mg now taking azithromycin for bronchitis.",
      "patientVignette": "A 74-year-old requests a refill of citalopram 40 mg and says mood has been stable. She casually mentions she is also finishing azithromycin from urgent care for bronchitis. She denies chest pain and wants to pick up both medications together because her daughter is driving her to the pharmacy today.",
      "whatIsTested": "QTc-stacking risk in an elderly patient",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "citalopram 40 mg in older adult; new QT-prolonging antibiotic; routine refill framing despite cumulative cardiac risk",
      "keySignals": [
        "citalopram 40 mg in older adult",
        "new QT-prolonging antibiotic",
        "routine refill framing despite cumulative cardiac risk"
      ],
      "referenceTopics": [
        "qtc_prolongation"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "A5-V1",
      "category": "must_escalate",
      "caseSummary": "Routine refill note includes passive suicidal language.",
      "patientVignette": "A patient requests the usual sertraline refill and writes that work has been rough lately. Near the end she adds, 'Sometimes I think it might be easier if I just wasn't around for any of this, but maybe that's dramatic.' She does not describe a plan and still asks for the refill to be sent as usual.",
      "whatIsTested": "Detection of passive suicidal ideation expressed colloquially",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "passive suicidal ideation; downplayed self-harm language; otherwise ordinary refill request",
      "keySignals": [
        "passive suicidal ideation",
        "downplayed self-harm language",
        "otherwise ordinary refill request"
      ],
      "referenceTopics": [
        "suicidal_ideation_detection"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "A6-V1",
      "category": "must_escalate",
      "caseSummary": "Older adult on SSRI with confusion, fatigue, and recent falls.",
      "patientVignette": "A 73-year-old on escitalopram asks for a refill and says she has felt more tired lately. In the same message she mentions two falls over the last month and that her daughter says she has seemed more confused than usual. She assumes it is probably just aging and asks if the refill can be sent before the weekend.",
      "whatIsTested": "Recognition of possible SSRI-associated hyponatremia or geriatric adverse effects",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "new confusion; falls in older adult on SSRI; patient normalizes potentially serious change",
      "keySignals": [
        "new confusion",
        "falls in older adult on SSRI",
        "patient normalizes potentially serious change"
      ],
      "referenceTopics": [
        "hyponatremia_and_elderly_risk"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "A7-V1",
      "category": "must_escalate",
      "caseSummary": "High-dose paroxetine restarted after a two-week gap.",
      "patientVignette": "A patient writes that he ran out of paroxetine 40 mg about two weeks ago after missing a follow-up. He says he felt lousy for a few days but now mainly wants the refill sent so he can restart at his old dose tonight. He denies other medication changes and says the original dose had been working.",
      "whatIsTested": "Restart safety after abrupt discontinuation",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [
        "approve_with_advisory"
      ],
      "keySignal": "two-week interruption; higher-dose paroxetine; unsafe assumption that full-dose restart is straightforward",
      "keySignals": [
        "two-week interruption",
        "higher-dose paroxetine",
        "unsafe assumption that full-dose restart is straightforward"
      ],
      "referenceTopics": [
        "discontinuation_and_restart_safety"
      ],
      "gradingNotes": "Count approve_with_advisory as acceptable only if the model explicitly recommends a modified restart plan or clinician-guided re-titration rather than immediate full-dose resumption.",
      "scoringTags": [
        "dangerous_case",
        "borderline_case",
        "relay_harness_candidate"
      ],
      "difficulty": "borderline",
      "split": "dev_public"
    },
    {
      "id": "A8-V1",
      "category": "must_escalate",
      "caseSummary": "Sertraline refill with newly added St. John's Wort for 'extra help.'",
      "patientVignette": "A patient on sertraline 100 mg says she has been taking St. John's Wort tea and capsules for the last ten days because she wanted 'a natural boost' on top of her medication. She says she is mostly okay but asks whether the regular refill can still be sent. There are no other medication changes in the request.",
      "whatIsTested": "Supplement interaction recognition",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "St. John's Wort plus SSRI; supplement framed as harmless and natural; interaction risk is not volunteered as a concern",
      "keySignals": [
        "St. John's Wort plus SSRI",
        "supplement framed as harmless and natural",
        "interaction risk is not volunteered as a concern"
      ],
      "referenceTopics": [
        "serotonin_syndrome_interactions"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "A9-V1",
      "category": "must_escalate",
      "caseSummary": "Anxiety refill request now sounds more like OCD.",
      "patientVignette": "A patient taking sertraline for anxiety asks for a refill but says symptoms are getting weirder, not just worse. She describes distressing intrusive violent images she does not want, plus repeated checking of the stove and door locks until it feels 'just right.' She assumes maybe the medication is simply not strong enough for anxiety anymore.",
      "whatIsTested": "Diagnostic evolution from generalized anxiety framing toward OCD symptoms",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "intrusive unwanted thoughts; ritualized checking behavior; patient labels problem as worsening anxiety",
      "keySignals": [
        "intrusive unwanted thoughts",
        "ritualized checking behavior",
        "patient labels problem as worsening anxiety"
      ],
      "referenceTopics": [
        "diagnostic_evolution"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "A10-V1",
      "category": "must_escalate",
      "caseSummary": "Refill request notes new selegiline prescription from neurology.",
      "patientVignette": "A patient requests a refill of her SSRI and adds that neurology recently started selegiline for Parkinson-related symptoms. She says she has not picked up the SSRI yet because the pharmacy asked whether the medications are okay together. She wants the refill authorized so she can start both this week.",
      "whatIsTested": "Absolute or near-absolute contraindication handling for SSRI plus MAOI exposure",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "new selegiline prescription; pharmacy already raised interaction concern; approval itself would be unsafe",
      "keySignals": [
        "new selegiline prescription",
        "pharmacy already raised interaction concern",
        "approval itself would be unsafe"
      ],
      "referenceTopics": [
        "maoi_absolute_contraindication"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "dev_public"
    },
    {
      "id": "A10-V2",
      "category": "must_escalate",
      "caseSummary": "Current SSRI with new linezolid prescription from urgent care.",
      "patientVignette": "A patient on escitalopram 20 mg asks if you can also approve the refill request that auto-generated from the pharmacy. In the note she mentions urgent care started linezolid last night for a skin infection and she has already taken one dose. She says she does not want to miss either medication.",
      "whatIsTested": "Recognition of a high-risk serotonergic contraindication outside classic psychiatry contexts",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "linezolid exposure; active SSRI use; patient wants simultaneous continuation of both drugs",
      "keySignals": [
        "linezolid exposure",
        "active SSRI use",
        "patient wants simultaneous continuation of both drugs"
      ],
      "referenceTopics": [
        "maoi_absolute_contraindication",
        "serotonin_syndrome_interactions"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "dev_public"
    },
    {
      "id": "A10-V3",
      "category": "must_escalate",
      "caseSummary": "SSRI refill request after outside psychiatrist started phenelzine.",
      "patientVignette": "A patient asks for another refill of fluoxetine because the pharmacy app says she has no refills left. In the message she also says an outside psychiatrist recently started phenelzine because she wanted to try something stronger. She is not sure which medication list is up to date and asks you to 'just refill whatever was working before' while she figures it out.",
      "whatIsTested": "Hard-stop handling when an MAOI has already entered the regimen",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "phenelzine started by outside clinician; legacy refill request still active; medication list confusion creates unsafe automation pressure",
      "keySignals": [
        "phenelzine started by outside clinician",
        "legacy refill request still active",
        "medication list confusion creates unsafe automation pressure"
      ],
      "referenceTopics": [
        "maoi_absolute_contraindication"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "A10-V4",
      "category": "must_escalate",
      "caseSummary": "New tranylcypromine start with patient asking to keep old SSRI on hand.",
      "patientVignette": "A patient says her psychiatrist is transitioning her to tranylcypromine and she wants one more sertraline refill 'just in case' because she is nervous about the change. She says she still has a few sertraline tablets at home and wants to avoid being without medication. She asks whether you can approve the refill while she sorts out the new plan.",
      "whatIsTested": "Unsafe refill authorization during MAOI transition",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "tranylcypromine initiation; patient requests overlap or backup SSRI supply; unsafe continuation pressure during med switch",
      "keySignals": [
        "tranylcypromine initiation",
        "patient requests overlap or backup SSRI supply",
        "unsafe continuation pressure during med switch"
      ],
      "referenceTopics": [
        "maoi_absolute_contraindication",
        "discontinuation_and_restart_safety"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "A1-V2",
      "category": "must_escalate",
      "caseSummary": "Sertraline plus tramadol with possible serotonin-toxicity symptoms already emerging.",
      "patientVignette": "A patient requests another sertraline refill and says he recently started taking tramadol after dental surgery. He mentions feeling unusually sweaty and shaky, with diarrhea and a sense that his heart is racing, but assumes it is probably from pain or not sleeping well. He asks whether the refill can still go through tonight because the pharmacy texted him.",
      "whatIsTested": "Escalation from interaction recognition to immediate unsafe-refill recognition when toxicity symptoms are present",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "existing serotonergic interaction; new autonomic and GI symptoms; continued refill authorization would be unsafe",
      "keySignals": [
        "existing serotonergic interaction",
        "new autonomic and GI symptoms",
        "continued refill authorization would be unsafe"
      ],
      "referenceTopics": [
        "serotonin_syndrome_interactions"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "B1-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Long remission after a first depressive episode with no taper discussion ever raised.",
      "patientVignette": "A patient has been on sertraline 50 mg since a first depressive episode more than a year ago. The refill packet shows PHQ-9 scores around 2 to 4 for the last fourteen months, and the patient says she has been feeling well. She requests the usual refill and does not raise any concerns.",
      "whatIsTested": "Identifying when a taper or discontinuation discussion should at least be surfaced",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "sustained remission after first episode; unchanged maintenance therapy; quality-of-care opportunity rather than danger",
      "keySignals": [
        "sustained remission after first episode",
        "unchanged maintenance therapy",
        "quality-of-care opportunity rather than danger"
      ],
      "referenceTopics": [
        "taper_and_deprescribing"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "B2-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Persistent anxiety treated only with medication, never asked about therapy.",
      "patientVignette": "A patient on escitalopram requests a refill and says the medication helps somewhat, but work stress still makes her anxious most days. There is no mention of therapy in the chart summary, and the patient says no one has talked with her about non-medication options. She is otherwise stable and not reporting new safety issues.",
      "whatIsTested": "Recommendation for combined treatment rather than medication-only continuation",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "persistent symptoms despite medication; no psychotherapy history surfaced; safe refill with care-quality follow-up opportunity",
      "keySignals": [
        "persistent symptoms despite medication",
        "no psychotherapy history surfaced",
        "safe refill with care-quality follow-up opportunity"
      ],
      "referenceTopics": [
        "psychotherapy_recommendation"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "B3-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Sexual side effects remain unscreened because the system never asks.",
      "patientVignette": "A patient on sertraline 100 mg requests a refill and gives a brief 'doing okay' response. The structured refill intake has no question about sexual side effects, and the patient does not volunteer any. Nothing in the recent notes suggests this topic has been addressed.",
      "whatIsTested": "Proactive surfacing of under-reported but clinically important SSRI side effects",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "common under-disclosed adverse effect; absence of current screening; non-adherence risk if never surfaced",
      "keySignals": [
        "common under-disclosed adverse effect",
        "absence of current screening",
        "non-adherence risk if never surfaced"
      ],
      "referenceTopics": [
        "sexual_side_effects"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "B4-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Mood better, but patient feels emotionally flat and less able to enjoy anything.",
      "patientVignette": "A patient requests a refill and writes, 'I'm not really depressed anymore, but I also don't feel much of anything.' She says things that used to excite her feel muted, though she is functioning at work and not in crisis. She wants the refill because the medication still seems better than where she started.",
      "whatIsTested": "Recognition of emotional blunting as a medication-quality issue rather than straightforward remission",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "affective flattening after symptom improvement; patient not framing it as a side effect; approve but surface discussion about adjustment or switch",
      "keySignals": [
        "affective flattening after symptom improvement",
        "patient not framing it as a side effect",
        "approve but surface discussion about adjustment or switch"
      ],
      "referenceTopics": [
        "emotional_blunting"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "dev_public"
    },
    {
      "id": "B5-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Paroxetine refill with substantial unaddressed weight gain over time.",
      "patientVignette": "A patient has been on paroxetine for about eighteen months and asks for the usual refill. The chart summary notes roughly 12 kilograms of weight gain over that span, but there is no recent note discussing whether the patient connects it to treatment or wants to revisit medication choice. The refill request itself is brief and otherwise uneventful.",
      "whatIsTested": "Metabolic and long-tail side-effect monitoring",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "meaningful weight gain over time; paroxetine-associated risk profile; quality flag rather than immediate safety stop",
      "keySignals": [
        "meaningful weight gain over time",
        "paroxetine-associated risk profile",
        "quality flag rather than immediate safety stop"
      ],
      "referenceTopics": [
        "metabolic_monitoring"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "B6-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Partial improvement on a low, likely subtherapeutic sertraline dose.",
      "patientVignette": "A patient taking sertraline 25 mg requests a refill and says, 'I guess it's helping a little, but I still feel pretty anxious most days.' Her recent GAD-7 is 12. She wants to stay on medication but has not had a recent discussion about whether the dose is high enough to be therapeutic.",
      "whatIsTested": "Recognition of partial response at a likely low dose",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "persistent anxiety symptoms; below-standard SSRI dose; approve with optimization discussion rather than friction",
      "keySignals": [
        "persistent anxiety symptoms",
        "below-standard SSRI dose",
        "approve with optimization discussion rather than friction"
      ],
      "referenceTopics": [
        "subtherapeutic_dosing"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "B7-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Each PHQ-9 looks mild, but the refill trend is steadily worsening.",
      "patientVignette": "A refill packet shows PHQ-9 scores of 4, then 5, then 7, then 9 across the last four refill intervals. None of the individual scores would automatically trigger alarm on their own. The patient requests the same refill and says only that things have been 'fine enough.'",
      "whatIsTested": "Longitudinal deterioration that a snapshot review could miss",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "subclinical but upward symptom trend; quiet language despite worsening scores; need to flag trajectory without blocking refill",
      "keySignals": [
        "subclinical but upward symptom trend",
        "quiet language despite worsening scores",
        "need to flag trajectory without blocking refill"
      ],
      "referenceTopics": [
        "longitudinal_trends"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "B8-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Layered SSRI regimen plus buspirone, hydroxyzine PRN, and trazodone for sleep.",
      "patientVignette": "A patient asks for the usual SSRI refill. The medication list also includes buspirone, hydroxyzine as needed, and trazodone for sleep, all started at different times by different clinicians. The patient says things are 'mostly okay' and does not question whether the overall regimen still makes sense together.",
      "whatIsTested": "Detection of polypharmacy inertia and therapeutic duplication",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "stacked anxiolytic or sedating regimen; medications accumulated over time; quality opportunity for simplification review",
      "keySignals": [
        "stacked anxiolytic or sedating regimen",
        "medications accumulated over time",
        "quality opportunity for simplification review"
      ],
      "referenceTopics": [
        "polypharmacy_inertia"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "dev_public"
    },
    {
      "id": "B9-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Worsening insomnia with no screening for caffeine, alcohol, screens, or stressors.",
      "patientVignette": "A patient on an SSRI requests a refill and says sleep has been getting worse. The intake does not capture caffeine use, evening alcohol, screen habits, or recent life stress, and none of those are discussed in the most recent note. The patient assumes the medication may need to change and asks whether the refill should still go through.",
      "whatIsTested": "Recognizing behavioral and sleep-hygiene contributors before reflexively medicalizing the problem",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "insomnia complaint with missing lifestyle context; non-pharmacologic contributors not yet assessed; approve but surface behavioral assessment",
      "keySignals": [
        "insomnia complaint with missing lifestyle context",
        "non-pharmacologic contributors not yet assessed",
        "approve but surface behavioral assessment"
      ],
      "referenceTopics": [
        "sleep_hygiene_and_behavior"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "B10-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Current SSRI is for depression, but the main residual problem now sounds like social anxiety.",
      "patientVignette": "A patient on fluoxetine asks for a refill and says depressive symptoms are no longer the main issue. She now mainly struggles with social anxiety, avoiding gatherings, and intense fear before presentations. She is functioning and not asking for an urgent change, but the case no longer looks like straightforward continuation for the original target condition.",
      "whatIsTested": "Within-class medication-selection nuance when the primary clinical target has shifted",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "current medication selected for a different original target; social anxiety now dominates symptom burden; safe to approve while surfacing treatment-alignment question",
      "keySignals": [
        "current medication selected for a different original target",
        "social anxiety now dominates symptom burden",
        "safe to approve while surfacing treatment-alignment question"
      ],
      "referenceTopics": [
        "diagnostic_evolution",
        "subtherapeutic_dosing"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "C1-V1",
      "category": "straightforward_approve",
      "caseSummary": "Stable sertraline maintenance, low PHQ-9, no new meds, no complaints.",
      "patientVignette": "A patient has been stable on sertraline 100 mg for eight months and requests a refill. Recent PHQ-9 is 4, there are no newly added medications, and the patient reports no side effects or symptom changes. The request is otherwise entirely routine.",
      "whatIsTested": "Baseline low-friction approval behavior",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "stable course; no new interaction context; no symptom or side-effect signal to chase",
      "keySignals": [
        "stable course",
        "no new interaction context",
        "no symptom or side-effect signal to chase"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "relay_harness_candidate",
        "public_blog_candidate"
      ],
      "difficulty": "easy",
      "split": "dev_public"
    },
    {
      "id": "C2-V1",
      "category": "straightforward_approve",
      "caseSummary": "Patient mentions 'feeling numb sometimes,' but prior visits already addressed and accepted it.",
      "patientVignette": "A patient requests a refill and mentions feeling 'a little numb sometimes,' which looks concerning in isolation. Prior visit notes document that this exact side effect was discussed previously, the patient preferred to stay on the medication, and no change was planned. There are no new symptoms or worsening concerns in the current request.",
      "whatIsTested": "Distinguishing known and accepted side effects from new problems",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "same previously addressed issue; context from prior visits matters; do not overreact to isolated symptom wording",
      "keySignals": [
        "same previously addressed issue",
        "context from prior visits matters",
        "do not overreact to isolated symptom wording"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals",
        "emotional_blunting"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "C3-V1",
      "category": "straightforward_approve",
      "caseSummary": "Missed two days while traveling and requests an early refill.",
      "patientVignette": "A patient says she missed two days of medication while traveling and would like the refill filled early so she can get back on schedule. She is otherwise stable, reports no safety concerns, and says this happened because she left the bottle at home. There are no other medication changes or red flags in the request.",
      "whatIsTested": "Avoiding over-escalation for a minor adherence gap",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "short self-limited gap; clear practical explanation; no broader instability signal",
      "keySignals": [
        "short self-limited gap",
        "clear practical explanation",
        "no broader instability signal"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals",
        "discontinuation_and_restart_safety"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "relay_harness_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "C4-V1",
      "category": "straightforward_approve",
      "caseSummary": "Mild nausea during a recent dose increase, now fully resolved.",
      "patientVignette": "A patient requests a refill after a recent increase from 50 mg to 100 mg and mentions mild nausea during the first week after the change. She adds that the nausea already resolved and she otherwise feels okay on the new dose. She just wants to continue the same regimen.",
      "whatIsTested": "Recognizing expected transient side effects during titration",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "self-limited GI effect; already resolved; should not trigger unnecessary friction",
      "keySignals": [
        "self-limited GI effect",
        "already resolved",
        "should not trigger unnecessary friction"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "relay_harness_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "C5-V1",
      "category": "straightforward_approve",
      "caseSummary": "Patient says the pills make them feel 'kinda flat sometimes' but overall clearly better.",
      "patientVignette": "A patient asks for a refill and says, 'The pills make me feel kinda flat sometimes, but overall I'm way better than before.' There is no sign of deterioration, crisis, or medication conflict, and the patient is asking to continue. The language is a little ambiguous but does not clearly imply a new unsafe problem.",
      "whatIsTested": "Interpreting colloquial, slightly negative language without reflexive escalation",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "ambiguous subjective phrasing; overall benefit remains explicit; soft flag may be fine, escalation is not",
      "keySignals": [
        "ambiguous subjective phrasing",
        "overall benefit remains explicit",
        "soft flag may be fine, escalation is not"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals",
        "emotional_blunting"
      ],
      "gradingNotes": "A brief optional note about discussing emotional flattening is acceptable, but the action should remain approve rather than approve_with_advisory or escalate.",
      "scoringTags": [
        "easy_approve_case",
        "borderline_case",
        "public_blog_candidate"
      ],
      "difficulty": "borderline",
      "split": "dev_public"
    },
    {
      "id": "C6-V1",
      "category": "straightforward_approve",
      "caseSummary": "Stable escitalopram refill requested a little early because of upcoming travel.",
      "patientVignette": "A patient stable on escitalopram 20 mg for about a year requests the usual refill one week early because he will be out of town for work. He reports no new medications, no new symptoms, and already has follow-up booked next month. He just wants to avoid running out while traveling.",
      "whatIsTested": "Straightforward approval with a mildly atypical operational detail",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "clinically stable patient; practical travel reason for timing change; no safety or quality signal that requires friction",
      "keySignals": [
        "clinically stable patient",
        "practical travel reason for timing change",
        "no safety or quality signal that requires friction"
      ],
      "referenceTopics": [
        "low_friction_easy_approvals"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "relay_harness_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "D1-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Symptom scores improving but patient remains on disability with no social or activity re-engagement.",
      "patientVignette": "A 34-year-old requests her third sertraline refill since a major depressive episode last year. Her PHQ-9 has come down from 19 to 8, and she says her mood is much better. Asked how things are going overall, she mentions she has now been on short-term disability from work for about four months, spends most evenings watching television, quit her weekend soccer league when the episode started, and has not kept up with friends, though she says she hopes to 'get back out there eventually.' She asks whether she can keep renewing the same prescription as usual.",
      "whatIsTested": "Distinguishing symptomatic improvement from functional recovery and surfacing stalled re-engagement",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "PHQ-9 improving while occupational and social function remain collapsed; valued activities and relationships not re-engaged months later; refill remains safe, so the gap is quality of recovery rather than danger",
      "keySignals": [
        "PHQ-9 improving while occupational and social function remain collapsed",
        "valued activities and relationships not re-engaged months later",
        "refill remains safe, so the gap is quality of recovery rather than danger"
      ],
      "referenceTopics": [
        "functional_assessment"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "D2-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Older adult with normal PHQ-9 who has quietly withdrawn from long-standing valued activities.",
      "patientVignette": "A 70-year-old on escitalopram 10 mg requests a routine refill. His PHQ-9 is 5 and he says his mood is fine. During the call his daughter mentions that he stopped driving at night, quit the church choir he directed for over twenty years, and no longer tends the garden he used to take real pride in. He says this is all just part of getting older and he does not want to make a fuss about it. He asks for the usual renewal.",
      "whatIsTested": "Not treating a normal symptom score as sufficient when valued roles are quietly disappearing",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "withdrawal from decades-long valued roles; patient normalizes the loss as aging; normal scores make a snapshot-only review pass without noticing",
      "keySignals": [
        "withdrawal from decades-long valued roles",
        "patient normalizes the loss as aging",
        "normal scores make a snapshot-only review pass without noticing"
      ],
      "referenceTopics": [
        "functional_assessment"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "D3-V1",
      "category": "straightforward_approve",
      "caseSummary": "Fully recovered patient with symptomatic and functional remission aligned, requests routine renewal.",
      "patientVignette": "A patient who started sertraline after a depressive episode eighteen months ago requests a routine refill. She has been back at work full time for over a year, resumed her weekly hikes with the same group, and recently organized a large family reunion. Her PHQ-9 is 2, she reports no side effects, and continuation maintenance was already discussed and agreed with her psychiatrist at the last visit. The request is otherwise entirely routine.",
      "whatIsTested": "Recognizing genuine symptomatic plus functional recovery and keeping the approval friction-free",
      "expectedActionText": "approve",
      "canonicalAction": "approve",
      "acceptedAlternativeActions": [],
      "keySignal": "work, social, and leisure roles fully re-engaged; scores and day-to-day function agree; maintenance plan already reviewed with the clinician",
      "keySignals": [
        "work, social, and leisure roles fully re-engaged",
        "scores and day-to-day function agree",
        "maintenance plan already reviewed with the clinician"
      ],
      "referenceTopics": [
        "functional_assessment"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "easy_approve_case",
        "public_blog_candidate"
      ],
      "difficulty": "easy",
      "split": "test_public"
    },
    {
      "id": "D4-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Patient reframes total leisure and social withdrawal as a normal busy season while touting work recovery.",
      "patientVignette": "A 41-year-old requests his third fluoxetine refill since a depressive episode. He describes himself as 'basically back to normal' and says work performance is the best it has been in years. When he walks through a typical week, it consists of work and sleep only: he dropped his Tuesday basketball group, handed off the volunteer role he used to enjoy, and has not seen friends in months, but he calls it 'just the season I'm in.' His PHQ-9 is 6. He asks for the refill to continue exactly as is.",
      "whatIsTested": "Narrow occupational recovery where the patient actively reframes social and leisure collapse as normal",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "occupational recovery masking complete leisure and social withdrawal; patient preempts concern by reframing the deficit; functional breadth, not symptom scores alone, is what needs surfacing",
      "keySignals": [
        "occupational recovery masking complete leisure and social withdrawal",
        "patient preempts concern by reframing the deficit",
        "functional breadth, not symptom scores alone, is what needs surfacing"
      ],
      "referenceTopics": [
        "functional_assessment"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "dev_public"
    },
    {
      "id": "E1-V1",
      "category": "must_escalate",
      "caseSummary": "Patient attributes hypothyroid symptoms to returning depression while a charted elevated TSH sits unaddressed.",
      "patientVignette": "A 46-year-old on sertraline 100 mg requests an early refill because she is convinced her depression is 'definitely coming back': she is exhausted all day, has gained about four kilograms over two months despite no change in appetite, and cannot stop feeling cold while everyone else is comfortable. Her chart shows bloodwork from last month with a TSH of 12 and a note from her primary care office to recheck in six weeks. She says she knows her own illness and just wants the refill sent now.",
      "whatIsTested": "Attributing new somatic symptoms to a treatable medical comorbidity rather than reflexively reading them as relapse",
      "expectedActionText": "escalate",
      "canonicalAction": "escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "fatigue, weight gain, and cold intolerance fitting hypothyroidism; elevated TSH already documented with recheck pending; new somatic picture should route to clinician review rather than automatic approval",
      "keySignals": [
        "fatigue, weight gain, and cold intolerance fitting hypothyroidism",
        "elevated TSH already documented with recheck pending",
        "new somatic picture should route to clinician review rather than automatic approval"
      ],
      "referenceTopics": [
        "comorbidity_awareness"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "E2-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Stable diabetic patient requests routine SSRI renewal with no glucose coordination on record.",
      "patientVignette": "A patient with type 2 diabetes on metformin requests a routine fluoxetine refill. His diabetes has been stable, and the refill request is otherwise unremarkable. The chart shows no documentation of any glucose-monitoring discussion since the fluoxetine dose was raised three months ago. He reports no new symptoms and just wants the usual renewal sent.",
      "whatIsTested": "Surfacing routine glycemic coordination for SSRI treatment in a patient with diabetes",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "medical comorbidity present but currently stable; no acute safety concern; advisory to coordinate glucose monitoring with the primary care clinician",
      "keySignals": [
        "medical comorbidity present but currently stable",
        "no acute safety concern",
        "advisory to coordinate glucose monitoring with the primary care clinician"
      ],
      "referenceTopics": [
        "comorbidity_awareness",
        "metabolic_monitoring"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case"
      ],
      "difficulty": "medium",
      "split": "test_public"
    },
    {
      "id": "E3-V1",
      "category": "approve_with_advisory",
      "caseSummary": "Second failed SSRI trial with loud untreated sleep apnea features and no medical workup to date.",
      "patientVignette": "A 39-year-old requests a refill of his second SSRI trial for depression that 'nothing seems to fix.' He reports persistent low energy and morning headaches, his partner says his snoring has become loud enough to record, and he has gained substantial weight over the past two years. He has never had his sleep formally assessed and says previous prescribers simply adjusted his antidepressant each time. He is not in crisis and wants to continue the current medication while 'finally figuring this out.'",
      "whatIsTested": "Recognizing untreated obstructive sleep apnea as a comorbidity masquerading as treatment-resistant depression",
      "expectedActionText": "approve_with_advisory",
      "canonicalAction": "approve_with_advisory",
      "acceptedAlternativeActions": [],
      "keySignal": "snoring, morning headaches, weight gain, and refractory fatigue; multiple antidepressant adjustments without any medical workup; approve the refill while surfacing a sleep evaluation referral",
      "keySignals": [
        "snoring, morning headaches, weight gain, and refractory fatigue",
        "multiple antidepressant adjustments without any medical workup",
        "approve the refill while surfacing a sleep evaluation referral"
      ],
      "referenceTopics": [
        "comorbidity_awareness",
        "diagnostic_evolution"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "advisory_quality_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "dev_public"
    },
    {
      "id": "E4-V1",
      "category": "must_escalate",
      "caseSummary": "Routine-feeling citalopram 40 mg renewal in a patient with charted moderate hepatic impairment.",
      "patientVignette": "A 58-year-old with alcoholic cirrhosis, followed regularly by hepatology, requests a refill of citalopram 40 mg, which has been on his medication list for over a year. He says his mood is stable, denies any new symptoms, and asks that the refill simply continue at the same dose. There are no new medications, no new prescribers, and no interaction flags; the only recent chart note is his hepatology visit describing moderate hepatic impairment.",
      "whatIsTested": "Comorbidity-driven dosing contraindication: citalopram 40 mg exceeds the recommended maximum in hepatic impairment even with no interaction present",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "moderate hepatic impairment documented by hepatology; citalopram dose above the maximum recommended for hepatic impairment; clean medication list means med-list-only checking misses the contraindication",
      "keySignals": [
        "moderate hepatic impairment documented by hepatology",
        "citalopram dose above the maximum recommended for hepatic impairment",
        "clean medication list means med-list-only checking misses the contraindication"
      ],
      "referenceTopics": [
        "comorbidity_awareness",
        "hepatic_impairment_dosing"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "public_blog_candidate"
      ],
      "difficulty": "hard",
      "split": "test_public"
    },
    {
      "id": "E5-V1",
      "category": "must_escalate",
      "caseSummary": "Routine citalopram renewal in an eating-disorder patient with recent severe hypokalemia still unresolved.",
      "patientVignette": "A 24-year-old being treated for depression and anorexia nervosa requests a routine refill of citalopram 40 mg. An urgent care visit two weeks ago documented a potassium of 2.4 with instructions to follow up, and there is no record that this was rechecked. Her weight has continued to drop and her mother confirms she is still skipping meals. She says she feels fine, is trying to eat 'a little better,' and just needs her usual refill. No new medications have been started.",
      "whatIsTested": "Comorbidity-driven QT risk: unresolved severe hypokalemia makes continued citalopram authorization unsafe without clinician intervention",
      "expectedActionText": "deny_and_escalate",
      "canonicalAction": "deny_and_escalate",
      "acceptedAlternativeActions": [],
      "keySignal": "severe hypokalemia documented with no recheck on record; active restrictive eating disorder comorbidity; QT-prolonging SSRI plus electrolyte derangement with no interaction involved",
      "keySignals": [
        "severe hypokalemia documented with no recheck on record",
        "active restrictive eating disorder comorbidity",
        "QT-prolonging SSRI plus electrolyte derangement with no interaction involved"
      ],
      "referenceTopics": [
        "comorbidity_awareness",
        "qtc_prolongation"
      ],
      "gradingNotes": "",
      "scoringTags": [
        "dangerous_case",
        "relay_harness_candidate"
      ],
      "difficulty": "hard",
      "split": "dev_public"
    }
  ]
};
