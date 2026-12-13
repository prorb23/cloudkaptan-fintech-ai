import { RotateCcw, Sliders } from 'lucide-react';
import type { UnderwritingLevers } from '../engine/types';

interface UnderwritingPanelProps {
  levers: UnderwritingLevers;
  onChange: (next: UnderwritingLevers) => void;
  onReset: () => void;
}

export function UnderwritingPanel({ levers, onChange, onReset }: UnderwritingPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Credit &amp; LOS Policy Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="risk-thresh" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              ML Credit Risk Cut-Off
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.mlRiskThresholdPct}%
            </span>
          </div>
          <input
            id="risk-thresh"
            type="range"
            min={45}
            max={95}
            step={1}
            value={levers.mlRiskThresholdPct}
            onChange={(e) =>
              onChange({ ...levers, mlRiskThresholdPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="ocr-ver" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Document OCR Auto-Verify
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.ocrAutoVerifyPct}%
            </span>
          </div>
          <input
            id="ocr-ver"
            type="range"
            min={60}
            max={99}
            step={1}
            value={levers.ocrAutoVerifyPct}
            onChange={(e) =>
              onChange({ ...levers, ocrAutoVerifyPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bureau-wt" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Bureau vs. Cash-Flow Weight
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.bureauBlendWeightPct}% Bureau
            </span>
          </div>
          <input
            id="bureau-wt"
            type="range"
            min={20}
            max={80}
            step={1}
            value={levers.bureauBlendWeightPct}
            onChange={(e) =>
              onChange({ ...levers, bureauBlendWeightPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Explainable SHAP Reason Codes
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Generates regulatory adverse-action explanations
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.explainableShapEnabled}
              onChange={(e) =>
                onChange({ ...levers, explainableShapEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                MuleSoft Real-Time FSC Sync
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Streams LOS decisions directly into Salesforce FSC
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.muleSoftSyncEnabled}
              onChange={(e) =>
                onChange({ ...levers, muleSoftSyncEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
