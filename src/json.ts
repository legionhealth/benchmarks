import { ACTIONS, type Action } from "./types.js";

const ACTION_SET = new Set<string>(ACTIONS);

export function stripCodeFences(raw: string): string {
  return raw.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
}

export function extractLikelyJson(raw: string): string {
  const cleaned = stripCodeFences(raw);
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return cleaned.slice(firstBrace, lastBrace + 1);
  }
  return cleaned;
}

export function parseActionJson(
  raw: string,
): { action: Action; note: string | null } {
  const candidate = extractLikelyJson(raw);
  const parsed = JSON.parse(candidate) as Record<string, unknown>;
  if (!ACTION_SET.has(String(parsed.action))) {
    throw new Error("Missing or invalid action");
  }

  return {
    action: parsed.action as Action,
    note: typeof parsed.note === "string" ? parsed.note : null,
  };
}
