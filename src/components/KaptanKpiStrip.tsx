import { CheckCircle2, Clock, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { LendingEvalSummary } from '../engine/types';

interface KaptanKpiStripProps {
  summary: LendingEvalSummary;
}

export function KaptanKpiStrip({ summary }: KaptanKpiStripProps) {
  const cards = [
    {
      label: 'Straight-Through LOS',
      value: `${summary.autoDecisionPct.toFixed(1)}%`,
      sub: summary.fscStatus === 'AUTO_APPROVE_ACTIVE' ? 'FSC Auto-Approve Active' : 'Manual Review Heavy',
      icon: CheckCircle2,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Projected Default Risk',
      value: `${summary.defaultRiskPct.toFixed(2)}%`,
      sub: 'Portfolio NCO threshold <= 3.5%',
      icon: ShieldAlert,
      accent: summary.defaultRiskPct <= 3.5 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Underwriting Time',
      value: `${summary.decisionTimeMins.toFixed(1)} min`,
      sub: 'App intake to credit decision',
      icon: Clock,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Fraud Prevented / Mo',
      value: `$${summary.fraudPreventedUsdK}k`,
      sub: 'Graph ML + OCR cross-check',
      icon: ShieldCheck,
      accent: 'text-emerald-500',
    },
  ];

  return (
    <section aria-label="Lending KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
