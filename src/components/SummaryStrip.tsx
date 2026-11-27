import { formatINR, LedgerTotals } from '../../shared/ledgerTypes.ts';
import type { UiCopy } from '../utils/i18n.ts';

interface SummaryStripProps {
  totals: LedgerTotals;
  isLoading: boolean;
  t: UiCopy;
}

export function SummaryStrip({ totals, isLoading, t }: SummaryStripProps) {
  if (isLoading) {
    return (
      <section aria-label={t.kpiTotalVolume} className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-[88px] rounded-xl border border-[#e2dfd6] bg-white p-4 animate-pulse"
          />
        ))}
      </section>
    );
  }

  return (
    <section
      aria-label={t.kpiTotalVolume}
      className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4"
    >
      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">{t.kpiTotalVolume}</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.totalVolume)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] tabular-nums truncate">
          {totals.entryCount} {t.kpiConfirmedSuffix}{' '}
          {totals.entryCount === 1 ? t.kpiDealSingular : t.kpiDealPlural}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">{t.kpiCashCollected}</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.cashCollected)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">{t.kpiCashSub}</p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">{t.kpiPendingUdhaar}</p>
        <p
          className={`mt-1 font-mono text-lg font-semibold tabular-nums truncate sm:text-2xl ${
            totals.pendingUdhaar > 0 ? 'text-[#b56422]' : 'text-[#163a2e]'
          }`}
        >
          {formatINR(totals.pendingUdhaar)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">
          {totals.pendingUdhaar > 0 ? t.kpiUdhaarPendingSub : t.kpiUdhaarSettledSub}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">{t.kpiCommission}</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.totalCommission)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">{t.kpiCommissionSub}</p>
      </div>
    </section>
  );
}
