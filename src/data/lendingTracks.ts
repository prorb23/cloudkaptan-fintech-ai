import type { LendingTrack } from '../engine/types';

export const CLOUDKAPTAN_LENDING_TRACKS: LendingTrack[] = [
  {
    id: 'smb-los-underwriting',
    name: 'Salesforce FSC SMB Loan Origination AI',
    shortLabel: 'SMB LOS AI',
    stackBadge: 'Salesforce FSC · Apex · XGBoost · SHAP',
    description:
      'Automates cash-flow underwriting, credit bureau blending, and explainable risk scoring inside Loan Origination Systems.',
    baseApprovalRatePct: 68.4,
    baseDefaultRiskPct: 3.8,
    baseDecisionMins: 42,
    monthlyApplications: 8500,
    defaultLevers: {
      mlRiskThresholdPct: 76,
      ocrAutoVerifyPct: 88,
      bureauBlendWeightPct: 55,
      explainableShapEnabled: true,
      muleSoftSyncEnabled: true,
    },
  },
  {
    id: 'alt-finance-fraud',
    name: 'Alternative Finance & Merchant Fraud Guard',
    shortLabel: 'Fraud Guard AI',
    stackBadge: 'MuleSoft · Graph ML · Anomaly Detection',
    description:
      'Detects synthetic identity rings, bank-statement tampering, and velocity spikes across online lending portals.',
    baseApprovalRatePct: 72.1,
    baseDefaultRiskPct: 4.5,
    baseDecisionMins: 19,
    monthlyApplications: 12400,
    defaultLevers: {
      mlRiskThresholdPct: 82,
      ocrAutoVerifyPct: 91,
      bureauBlendWeightPct: 45,
      explainableShapEnabled: true,
      muleSoftSyncEnabled: true,
    },
  },
  {
    id: 'doc-ocr-kyc',
    name: 'Automated Financial Statement & KYC AI',
    shortLabel: 'KYC & Doc OCR',
    stackBadge: 'Document AI · Salesforce Flow · REST API',
    description:
      'Extracts tax returns, balance sheets, and KYC proofs with zero-touch Salesforce Financial Services Cloud sync.',
    baseApprovalRatePct: 79.5,
    baseDefaultRiskPct: 2.9,
    baseDecisionMins: 11,
    monthlyApplications: 15200,
    defaultLevers: {
      mlRiskThresholdPct: 74,
      ocrAutoVerifyPct: 94,
      bureauBlendWeightPct: 50,
      explainableShapEnabled: false,
      muleSoftSyncEnabled: true,
    },
  },
];
