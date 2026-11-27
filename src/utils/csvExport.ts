import type { LedgerEntry } from '../../shared/ledgerTypes.ts';

function sanitizeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  // Neutralize spreadsheet formula injection if a field begins with =, +, -, @, tab, or CR
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function buildLedgerCsv(entries: readonly LedgerEntry[]): string {
  const headers = [
    'Slip No',
    'Date',
    'Party Name',
    'Role',
    'Commodity',
    'Quantity',
    'Unit',
    'Rate (INR)',
    'Gross Amount (INR)',
    'Commission (%)',
    'Commission Amount (INR)',
    'Net Payable (INR)',
    'Cash Paid (INR)',
    'Baaki Udhaar (INR)',
    'Language',
  ];

  const rows = entries.map((e) => [
    e.receiptNo,
    new Date(e.createdAt).toLocaleString('en-IN'),
    e.partyName,
    e.role,
    e.commodity,
    e.quantity,
    e.unit,
    e.rate,
    e.grossAmount,
    e.commissionPct,
    e.commissionAmount,
    e.netPayable,
    e.cashPaid,
    e.udhaar,
    e.language,
  ]);

  return [
    headers.map(sanitizeCsvCell).join(','),
    ...rows.map((row) => row.map(sanitizeCsvCell).join(',')),
  ].join('\r\n');
}
