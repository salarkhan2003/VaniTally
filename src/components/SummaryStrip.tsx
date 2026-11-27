import { formatINR, LedgerTotals } from '../../shared/ledgerTypes.ts';

interface SummaryStripProps {
  totals: LedgerTotals;
  isLoading: boolean;
}

export function SummaryStrip({ totals, isLoading }: SummaryStripProps) {
  if (isLoading) {
    return (
      <section aria-label="Ledger Totals" className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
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
      aria-label="Ledger Totals"
      className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4"
    >
      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">Total Mandi Volume</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.totalVolume)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] tabular-nums truncate">
          {totals.entryCount} confirmed {totals.entryCount === 1 ? 'deal' : 'deals'}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">Cash Collected</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.cashCollected)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">Nagad settled at counter</p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">Pending Udhaar</p>
        <p
          className={`mt-1 font-mono text-lg font-semibold tabular-nums truncate sm:text-2xl ${
            totals.pendingUdhaar > 0 ? 'text-[#b56422]' : 'text-[#163a2e]'
          }`}
        >
          {formatINR(totals.pendingUdhaar)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">
          {totals.pendingUdhaar > 0 ? 'Baaki payable across deals' : 'All accounts settled'}
        </p>
      </div>

      <div className="min-w-0 rounded-xl border border-[#e2dfd6] bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
        <p className="text-xs font-medium text-[#5a6d65] truncate">Arhat Commission</p>
        <p className="mt-1 font-mono text-lg font-semibold text-[#163a2e] tabular-nums truncate sm:text-2xl">
          {formatINR(totals.totalCommission)}
        </p>
        <p className="mt-0.5 text-xs text-[#6f7f78] truncate">Mandi agent fee accrued</p>
      </div>
    </section>
  );
}
