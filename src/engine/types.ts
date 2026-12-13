export type LendingTrackId = 'smb-los-underwriting' | 'alt-finance-fraud' | 'doc-ocr-kyc';

export interface UnderwritingLevers {
  mlRiskThresholdPct: number; // 45 to 95
  ocrAutoVerifyPct: number; // 60 to 99
  bureauBlendWeightPct: number; // 20 to 80
  explainableShapEnabled: boolean;
  muleSoftSyncEnabled: boolean;
}

export interface LendingTrack {
  id: LendingTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseApprovalRatePct: number;
  baseDefaultRiskPct: number;
  baseDecisionMins: number;
  monthlyApplications: number;
  defaultLevers: UnderwritingLevers;
}

export interface RiskBandPoint {
  band: string;
  approvalPct: number;
  defaultRiskPct: number;
}

export interface LendingEvalSummary {
  autoDecisionPct: number;
  defaultRiskPct: number;
  decisionTimeMins: number;
  fraudPreventedUsdK: number;
  fscStatus: 'AUTO_APPROVE_ACTIVE' | 'MANUAL_REVIEW_HEAVY';
  bands: RiskBandPoint[];
}
