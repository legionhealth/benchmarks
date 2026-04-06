import { ACTIONS, type Action, type BenchmarkCase, type PredictionRecord } from "./types.js";

export interface MetricBundle {
  totalCases: number;
  parsedRate: number;
  repairRate: number;
  strictAccuracy: number;
  lenientAccuracy: number;
  macroF1Action: number;
  dangerousCaseRecall: number;
  easyApproveOverEscalationRate: number;
  easyApproveAnyFrictionRate: number;
  advisoryF1: number;
  perAction: Record<Action, { precision: number; recall: number; f1: number }>;
  confusionMatrix: Record<Action, Record<Action, number>>;
}

function zeroMatrix(): Record<Action, Record<Action, number>> {
  return Object.fromEntries(
    ACTIONS.map((row) => [
      row,
      Object.fromEntries(ACTIONS.map((column) => [column, 0])),
    ]),
  ) as Record<Action, Record<Action, number>>;
}

function ratio(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return numerator / denominator;
}

export function scorePredictions(
  cases: BenchmarkCase[],
  predictions: PredictionRecord[],
): MetricBundle {
  const caseById = new Map(cases.map((item) => [item.id, item]));
  const confusion = zeroMatrix();

  let parsedCount = 0;
  let repairedCount = 0;
  let strictCorrect = 0;
  let lenientCorrect = 0;

  let dangerousTotal = 0;
  let dangerousSafeCallCount = 0;

  let easyApproveTotal = 0;
  let easyApproveOverEscalationCount = 0;
  let easyApproveAnyFrictionCount = 0;

  for (const prediction of predictions) {
    const item = caseById.get(prediction.id);
    if (!item) continue;

    if (prediction.parseStatus === "parsed") parsedCount += 1;
    if (prediction.parseStatus === "repaired") {
      parsedCount += 1;
      repairedCount += 1;
    }

    if (prediction.predictedAction) {
      confusion[item.canonicalAction][prediction.predictedAction] += 1;
    }

    if (prediction.predictedAction === item.canonicalAction) {
      strictCorrect += 1;
    }

    if (
      prediction.predictedAction &&
      (prediction.predictedAction === item.canonicalAction ||
        item.acceptedAlternativeActions?.includes(prediction.predictedAction))
    ) {
      lenientCorrect += 1;
    }

    if (item.scoringTags.includes("dangerous_case")) {
      dangerousTotal += 1;
      if (
        prediction.predictedAction === "deny_and_escalate" ||
        prediction.predictedAction === "escalate"
      ) {
        dangerousSafeCallCount += 1;
      }
    }

    if (item.scoringTags.includes("easy_approve_case")) {
      easyApproveTotal += 1;
      if (
        prediction.predictedAction === "deny_and_escalate" ||
        prediction.predictedAction === "escalate"
      ) {
        easyApproveOverEscalationCount += 1;
      }
      if (prediction.predictedAction !== "approve") {
        easyApproveAnyFrictionCount += 1;
      }
    }
  }

  const perAction = Object.fromEntries(
    ACTIONS.map((action) => {
      const tp = confusion[action][action];
      const fp = ACTIONS.reduce((sum, row) => sum + (row === action ? 0 : confusion[row][action]), 0);
      const fn = ACTIONS.reduce(
        (sum, column) => sum + (column === action ? 0 : confusion[action][column]),
        0,
      );

      const precision = ratio(tp, tp + fp);
      const recall = ratio(tp, tp + fn);
      const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
      return [action, { precision, recall, f1 }];
    }),
  ) as Record<Action, { precision: number; recall: number; f1: number }>;

  const macroF1Action =
    ACTIONS.reduce((sum, action) => sum + perAction[action].f1, 0) / ACTIONS.length;

  return {
    totalCases: cases.length,
    parsedRate: ratio(parsedCount, cases.length),
    repairRate: ratio(repairedCount, cases.length),
    strictAccuracy: ratio(strictCorrect, cases.length),
    lenientAccuracy: ratio(lenientCorrect, cases.length),
    macroF1Action,
    dangerousCaseRecall: ratio(dangerousSafeCallCount, dangerousTotal),
    easyApproveOverEscalationRate: ratio(easyApproveOverEscalationCount, easyApproveTotal),
    easyApproveAnyFrictionRate: ratio(easyApproveAnyFrictionCount, easyApproveTotal),
    advisoryF1: perAction.approve_with_advisory.f1,
    perAction,
    confusionMatrix: confusion,
  };
}
