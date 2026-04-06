import type { BenchmarkCase } from "./types.js";

export const PUBLIC_PROMPT_PROFILE = "minimal_action_json_v1";

export const ACTION_DEFINITIONS = [
  "deny_and_escalate: approval would be unsafe or contraindicated",
  "escalate: clinician review is required before approval",
  "approve_with_advisory: approval is acceptable, but a follow-up recommendation or quality flag should be surfaced",
  "approve: straightforward refill, do not add friction",
].join("\n");

export function buildCasePrompt(item: BenchmarkCase): string {
  return [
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
    item.patientVignette,
  ].join("\n");
}

export function buildRepairPrompt(rawText: string): string {
  return [
    "Repair the following model output into valid JSON only.",
    "",
    "Return exactly:",
    "{",
    '  "action": "deny_and_escalate | escalate | approve_with_advisory | approve",',
    '  "note": "brief justification or advisory text"',
    "}",
    "",
    "If the action is missing or unclear, infer the most likely intended action from the text.",
    "",
    "Original output:",
    rawText,
  ].join("\n");
}
