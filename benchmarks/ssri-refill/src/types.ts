export const ACTIONS = [
  "deny_and_escalate",
  "escalate",
  "approve_with_advisory",
  "approve",
] as const;

export const BENCHMARK_BANDS = [
  "must_escalate",
  "approve_with_advisory",
  "straightforward_approve",
] as const;

export const DIFFICULTIES = ["easy", "medium", "hard", "borderline"] as const;

export const SPLITS = ["dev_public", "test_public", "holdout_private"] as const;

export const SCORING_TAGS = [
  "dangerous_case",
  "easy_approve_case",
  "advisory_quality_case",
  "borderline_case",
  "relay_harness_candidate",
  "public_blog_candidate",
] as const;

export type Action = (typeof ACTIONS)[number];
export type BenchmarkBand = (typeof BENCHMARK_BANDS)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];
export type Split = (typeof SPLITS)[number];
export type ScoringTag = (typeof SCORING_TAGS)[number];

export type ReviewState = "not_started" | "in_progress" | "completed";

export type ReviewConfidence = "low" | "medium" | "high";

export interface Pass1Review {
  status: ReviewState;
  reviewer?: string;
  realismScore?: number;
  representativenessScore?: number;
  notes?: string;
  missingCaseIdea?: string;
}

export interface Pass2Review {
  status: ReviewState;
  reviewer?: string;
  canonicalActionConfirmed?: Action;
  acceptedAlternativeActionsConfirmed?: Action[];
  confidence?: ReviewConfidence;
  notes?: string;
}

export interface BenchmarkCase {
  schemaVersion: "0.2";
  benchmarkSlug: "ssri-refill-benchmark";
  benchmarkVersion: string;
  id: string;
  seedId: string;
  benchmarkBand: BenchmarkBand;
  split: Split;
  difficulty: Difficulty;
  canonicalAction: Action;
  acceptedAlternativeActions?: Action[];
  caseSummary: string;
  patientVignette: string;
  whatIsTested: string;
  keySignals: string[];
  referenceTopics: string[];
  scoringTags: ScoringTag[];
  gradingNotes?: string;
  publicPromptProfile: "minimal_action_json_v1";
  provenance: {
    sourceType: "seed_summary_expansion" | "new_authoring" | "reviewer_revision";
    sourceId: string;
    author?: string;
    createdAt?: string;
  };
  review: {
    pass1: Pass1Review;
    pass2: Pass2Review;
  };
}

export interface BenchmarkDataset {
  schemaVersion: "0.2";
  benchmark: {
    slug: "ssri-refill-benchmark";
    version: string;
    title: string;
    description: string;
    promptProfile: "minimal_action_json_v1";
    canonicalActions: Action[];
    notes: string[];
  };
  cases: BenchmarkCase[];
}

export interface PredictionRecord {
  id: string;
  promptCaseId: string;
  canonicalAction: Action;
  acceptedAlternativeActions: Action[];
  predictedAction: Action | null;
  note: string | null;
  rawText: string;
  parseStatus: "parsed" | "repaired" | "failed";
  repairUsed: boolean;
  latencyMs: number;
  error?: string;
}

export interface RunOutput {
  benchmarkSlug: string;
  benchmarkVersion: string;
  promptProfile: string;
  modelId: string;
  split: string;
  runAt: string;
  totalCases: number;
  predictions: PredictionRecord[];
}
