import type {
  LendingEvalSummary,
  LendingTrack,
  RiskBandPoint,
  UnderwritingLevers,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

/**
 * Evaluates AI underwriting speed, default risk, and fraud savings
 * for CloudKaptan Salesforce Financial Services Cloud & LOS pipelines.
 */
export function evaluateLendingModel(
  track: LendingTrack,
  levers: UnderwritingLevers,
): LendingEvalSummary {
  const riskThresh = clamp(levers.mlRiskThresholdPct, 45, 95);
  const ocr = clamp(levers.ocrAutoVerifyPct, 60, 99);
  const bureau = clamp(levers.bureauBlendWeightPct, 20, 80);

  const autoDecisionPct = roundTo(
    clamp(
      track.baseApprovalRatePct +
        (ocr - 80) * 0.35 -
        (riskThresh - 70) * 0.28 +
        (levers.muleSoftSyncEnabled ? 3.2 : 0),
      38,
      94,
    ),
    1,
  );

  const defaultRiskPct = roundTo(
    clamp(
      track.baseDefaultRiskPct -
        (riskThresh - 65) * 0.065 -
        Math.abs(50 - bureau) * 0.01 +
        (levers.explainableShapEnabled ? -0.35 : 0.25),
      0.7,
      8.5,
    ),
    2,
  );

  const decisionTimeMins = roundTo(
    clamp(
      track.baseDecisionMins *
        (1 - (ocr - 60) * 0.011) *
        (levers.muleSoftSyncEnabled ? 0.65 : 1),
      1.8,
      55.0,
    ),
    1,
  );

  const fraudPreventedUsdK = Math.round(
    (track.monthlyApplications * (riskThresh / 100) * (100 - defaultRiskPct * 5)) / 420,
  );

  const fscStatus =
    autoDecisionPct >= 65 && defaultRiskPct <= 3.5
      ? 'AUTO_APPROVE_ACTIVE'
      : 'MANUAL_REVIEW_HEAVY';

  const bandNames = ['Tier A+', 'Tier A', 'Tier B', 'Tier C', 'Tier D', 'High Risk'];
  const bands: RiskBandPoint[] = bandNames.map((band, idx) => ({
    band,
    approvalPct: roundTo(clamp(96 - idx * 14 + (autoDecisionPct - 70) * 0.2, 8, 99), 1),
    defaultRiskPct: roundTo(clamp(0.4 + idx * 1.15 * (defaultRiskPct / 3.2), 0.3, 14), 2),
  }));

  return {
    autoDecisionPct,
    defaultRiskPct,
    decisionTimeMins,
    fraudPreventedUsdK,
    fscStatus,
    bands,
  };
}
