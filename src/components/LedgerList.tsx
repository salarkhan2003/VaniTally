import { useMemo, useState } from 'react';
import { CheckCircle2, Download, FileText, Search, Trash2 } from 'lucide-react';
import { formatINR, LedgerEntry } from '../../shared/ledgerTypes.ts';
import { buildLedgerCsv } from '../utils/csvExport.ts';

type LedgerFilter = 'all' | 'udhaar' | 'settled';

interface LedgerListProps {
  entries: LedgerEntry[];
  isLoading: boolean;
  selectedEntryId: string | null;
  onSelectEntry: (entry: LedgerEntry) => void;
  onSettleCash: (entry: LedgerEntry, newCashPaid: number) => Promise<void>;
  onDeleteEntry: (id: string) => Promise<void>;
}

export function LedgerList({
  entries,
  isLoading,
  selectedEntryId,
  onSelectEntry,
  onSettleCash,
  onDeleteEntry,
}: LedgerListProps) {
  const [filter, setFilter] = useState<LedgerFilter>('all');
  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (filter === 'udhaar' && entry.udhaar <= 0) return false;
      if (filter === 'settled' && entry.udhaar > 0) return false;
      if (!q) return true;
      return (
        entry.partyName.toLowerCase().includes(q) ||
        entry.commodity.toLowerCase().includes(q) ||
        entry.receiptNo.toLowerCase().includes(q)
      );
    });
  }, [entries, filter, query]);

  const handleMarkSettled = async (entry: LedgerEntry) => {
    setBusyId(entry.id);
    try {
      await onSettleCash(entry, entry.netPayable);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await onDeleteEntry(id);
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadCsv = () => {
    const targetEntries = filteredEntries.length > 0 ? filteredEntries : entries;
    if (targetEntries.length === 0) return;

    const csv = buildLedgerCsv(targetEntries);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vanitally-mandi-ledger-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="mandi-ledger"
      className="scroll-mt-16 rounded-2xl border border-[#e2dfd6] bg-white p-4 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#163a2e]">
            Confirmed Mandi Ledger
          </h2>
          <p className="mt-0.5 text-sm text-[#5a6d65]">
            Persisted locally across sessions · {entries.length}{' '}
            {entries.length === 1 ? 'record' : 'records'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div
            role="group"
            aria-label="Filter ledger entries"
            className="inline-flex max-w-full overflow-x-auto rounded-lg border border-[#e2dfd6] bg-[#f6f5f0] p-1"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'udhaar', label: 'Udhaar Pending' },
                { id: 'settled', label: 'Settled' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] sm:min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#163a2e] text-white'
                      : 'text-[#475d54] hover:text-[#163a2e]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            disabled={entries.length === 0}
            className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-[#d6d2c7] bg-white px-3 py-1.5 text-xs font-semibold text-[#163a2e] hover:bg-[#f2f0e8] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f7f78]"
          aria-hidden="true"
        />
        <label htmlFor="ledger-search" className="sr-only">
          Search party, commodity, or slip number
        </label>
        <input
          id="ledger-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search party, commodity, or slip (e.g., Rameshwar, mirchi, VT-101)..."
          className="min-h-[44px] w-full rounded-xl border border-[#d6d2c7] bg-[#faf9f6] pl-10 pr-3.5 text-base sm:text-sm text-[#132a22] placeholder:text-[#7c8c85] focus:border-[#163a2e] focus:bg-white focus:outline-none"
        />
      </div>

      {isLoading ? (
        <div className="mt-4 space-y-2.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-16 rounded-xl border border-[#ece9e0] bg-[#faf9f6] animate-pulse"
            />
          ))}
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-[#d6d2c7] bg-[#faf9f6] px-4 py-8 text-center">
          <p className="text-sm font-medium text-[#3d544b]">
            No matching Mandi transactions found.
          </p>
          <p className="mt-1 text-xs text-[#6f7f78]">
            {entries.length === 0
              ? 'Speak or tap a sample utterance on the left to record your first deal.'
              : 'Clear your search or switch the filter tab to view other entries.'}
          </p>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-[#ece9e0]">
          {filteredEntries.map((entry) => {
            const isSelected = selectedEntryId === entry.id;
            const isBusy = busyId === entry.id;
            const timeLabel = new Date(entry.createdAt).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <article
                key={entry.id}
                className={`py-3.5 transition-colors ${
                  isSelected ? 'bg-[#f4f7f5] -mx-2 px-2 rounded-xl' : ''
                }`}
              >
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-sm font-bold text-[#132a22]">
                        {entry.partyName}
                      </h3>
                      <span className="text-xs text-[#5a6d65]">
                        {entry.role} · {entry.receiptNo} · {timeLabel}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#2d453c] tabular-nums">
                      <span className="font-mono font-semibold">
                        {entry.quantity} {entry.unit}
                      </span>{' '}
                      <span className="capitalize font-medium">{entry.commodity}</span>{' '}
                      <span className="text-[#5a6d65]">@</span>{' '}
                      <span className="font-mono">{formatINR(entry.rate)}</span>
                      <span className="text-[#5a6d65]">
                        {' '}
                        · Arhat {entry.commissionPct}% (-{formatINR(entry.commissionAmount)})
                      </span>
                    </p>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 sm:flex-col sm:items-end sm:gap-0.5 shrink-0">
                    <p className="font-mono text-sm font-bold text-[#163a2e] tabular-nums">
                      Net {formatINR(entry.netPayable)}
                    </p>
                    <p
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        entry.udhaar > 0 ? 'text-[#b56422]' : 'text-[#475d54]'
                      }`}
                    >
                      {entry.udhaar > 0
                        ? `Baaki Udhaar: ${formatINR(entry.udhaar)}`
                        : `Paid ${formatINR(entry.cashPaid)} · Settled`}
                    </p>
                  </div>
                </div>

                {/* Action controls */}
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#6f7f78] tabular-nums">
                    Cash Paid: {formatINR(entry.cashPaid)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectEntry(entry)}
                      className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'border-[#163a2e] bg-[#163a2e] text-white'
                          : 'border-[#d6d2c7] bg-white text-[#163a2e] hover:bg-[#f2f0e8]'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Patti</span>
                    </button>

                    {entry.udhaar > 0 && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleMarkSettled(entry)}
                        className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#c97b36]/40 bg-[#fdf6ec] px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs font-semibold text-[#8b4b13] hover:bg-[#faecd9] disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Settle Udhaar</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(entry.id)}
                      aria-label={`Delete entry ${entry.receiptNo}`}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-lg border border-transparent text-[#6f7f78] hover:border-[#e2dfd6] hover:bg-[#faf9f6] hover:text-red-700 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
