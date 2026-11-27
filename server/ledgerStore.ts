import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  computeLedgerMath,
  computeLedgerTotals,
  MANDI_UNITS,
  SPEECH_LANGUAGES,
} from '../shared/ledgerTypes.ts';
import type {
  LedgerEntry,
  LedgerTotals,
  MandiUnit,
  PartyRole,
  SpeechLang,
} from '../shared/ledgerTypes.ts';

function resolveDataDir(): string {
  if (process.env.DATA_DIR && process.env.DATA_DIR.trim().length > 0) {
    return path.resolve(process.env.DATA_DIR.trim());
  }
  if (fs.existsSync('/app/data')) {
    return '/app/data';
  }
  return path.resolve(process.cwd(), 'data');
}

const DATA_DIR = resolveDataDir();
const LEDGER_FILE = path.join(DATA_DIR, 'ledger.json');

function buildSeedEntry(
  offsetMinutes: number,
  receiptNo: string,
  partyName: string,
  role: PartyRole,
  quantity: number,
  unit: MandiUnit,
  commodity: string,
  rate: number,
  commissionPct: number,
  cashPaid: number,
  rawUtterance: string,
  language: SpeechLang,
): LedgerEntry {
  const math = computeLedgerMath(quantity, rate, commissionPct, cashPaid);
  const createdAt = new Date(Date.now() - offsetMinutes * 60_000).toISOString();
  return {
    id: crypto.randomUUID(),
    receiptNo,
    partyName,
    role,
    quantity,
    unit,
    commodity,
    rate,
    commissionPct,
    cashPaid,
    rawUtterance,
    language,
    createdAt,
    ...math,
  };
}

function getSeedEntries(): LedgerEntry[] {
  return [
    buildSeedEntry(
      145,
      'VT-101',
      'Rameshwar Patil',
      'Kisan',
      24,
      'bora',
      'pyaz',
      1180,
      4,
      15000,
      'Rameshwar Patil kisan, 24 bora pyaz, 1180 ka bhav, 4% commission, 15000 cash diya, baaki udhaar',
      'hi-IN',
    ),
    buildSeedEntry(
      95,
      'VT-102',
      'Venkatesh Reddy',
      'Kisan',
      16,
      'basta',
      'mirchi',
      4650,
      3,
      50000,
      'Venkatesh Reddy rythu, 16 basta mirchi, 4650 rate, 3% commission, 50000 cash ichanu, baki udhaar',
      'te-IN',
    ),
    buildSeedEntry(
      42,
      'VT-103',
      'Mahadev Traders',
      'Buyer',
      30,
      'crate',
      'tamatar',
      620,
      2,
      18228,
      'Mahadev Traders buyer, 30 crate tamatar, 620 rate, 2% commission, 18228 cash paid',
      'en-IN',
    ),
  ];
}

function ensureStoreInitialized(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(LEDGER_FILE)) {
    const seeded = getSeedEntries();
    writeLedgerFile(seeded);
  }
}

function writeLedgerFile(entries: LedgerEntry[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempFile = `${LEDGER_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(entries, null, 2), 'utf8');
  fs.renameSync(tempFile, LEDGER_FILE);
}

function readLedgerFile(): LedgerEntry[] {
  ensureStoreInitialized();
  try {
    const raw = fs.readFileSync(LEDGER_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = getSeedEntries();
      writeLedgerFile(seeded);
      return seeded;
    }
    return parsed as LedgerEntry[];
  } catch {
    const seeded = getSeedEntries();
    writeLedgerFile(seeded);
    return seeded;
  }
}

function nextReceiptNumber(entries: readonly LedgerEntry[]): string {
  let maxNum = 100;
  for (const entry of entries) {
    const match = entry.receiptNo?.match(/^VT-(\d+)$/);
    if (match) {
      const n = Number(match[1]);
      if (Number.isFinite(n) && n > maxNum) {
        maxNum = n;
      }
    }
  }
  return `VT-${maxNum + 1}`;
}

export interface CreateEntryInput {
  partyName: unknown;
  role: unknown;
  quantity: unknown;
  unit: unknown;
  commodity: unknown;
  rate: unknown;
  commissionPct: unknown;
  cashPaid: unknown;
  rawUtterance?: unknown;
  language?: unknown;
}

export function listLedger(): { entries: LedgerEntry[]; totals: LedgerTotals } {
  const entries = readLedgerFile();
  return {
    entries,
    totals: computeLedgerTotals(entries),
  };
}

export function createLedgerEntry(input: CreateEntryInput): {
  entry: LedgerEntry;
  entries: LedgerEntry[];
  totals: LedgerTotals;
} {
  const partyName = typeof input.partyName === 'string' ? input.partyName.trim().slice(0, 80) : '';
  if (!partyName) {
    throw new Error('Party name is required.');
  }

  const role: PartyRole = input.role === 'Buyer' ? 'Buyer' : 'Kisan';

  const quantity = Number(input.quantity);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1_000_000) {
    throw new Error('Quantity must be a positive number.');
  }

  const unit: MandiUnit =
    typeof input.unit === 'string' && (MANDI_UNITS as readonly string[]).includes(input.unit)
      ? (input.unit as MandiUnit)
      : 'bora';

  const commodity =
    typeof input.commodity === 'string' && input.commodity.trim().length > 0
      ? input.commodity.trim().slice(0, 40).toLowerCase()
      : 'pyaz';

  const rate = Number(input.rate);
  if (!Number.isFinite(rate) || rate <= 0 || rate > 10_000_000) {
    throw new Error('Rate per unit must be a positive number.');
  }

  const commissionPctRaw = Number(input.commissionPct ?? 0);
  const commissionPct =
    Number.isFinite(commissionPctRaw) && commissionPctRaw >= 0 && commissionPctRaw <= 50
      ? Math.round(commissionPctRaw * 100) / 100
      : 0;

  const cashPaidRaw = Number(input.cashPaid ?? 0);
  const cashPaid =
    Number.isFinite(cashPaidRaw) && cashPaidRaw >= 0 && cashPaidRaw <= 1_000_000_000
      ? Math.round(cashPaidRaw)
      : 0;

  const validLangCodes = SPEECH_LANGUAGES.map((l) => l.code);
  const language: SpeechLang =
    typeof input.language === 'string' && (validLangCodes as string[]).includes(input.language)
      ? (input.language as SpeechLang)
      : 'hi-IN';

  const rawUtterance =
    typeof input.rawUtterance === 'string' ? input.rawUtterance.trim().slice(0, 400) : '';

  const math = computeLedgerMath(quantity, rate, commissionPct, cashPaid);
  const entries = readLedgerFile();

  const newEntry: LedgerEntry = {
    id: crypto.randomUUID(),
    receiptNo: nextReceiptNumber(entries),
    partyName,
    role,
    quantity,
    unit,
    commodity,
    rate,
    commissionPct,
    cashPaid,
    rawUtterance,
    language,
    createdAt: new Date().toISOString(),
    ...math,
  };

  const updatedEntries = [newEntry, ...entries];
  writeLedgerFile(updatedEntries);

  return {
    entry: newEntry,
    entries: updatedEntries,
    totals: computeLedgerTotals(updatedEntries),
  };
}

export function updateLedgerEntryCash(
  id: string,
  cashPaidInput: unknown,
): { entry: LedgerEntry; entries: LedgerEntry[]; totals: LedgerTotals } {
  const entries = readLedgerFile();
  const idx = entries.findIndex((item) => item.id === id);
  if (idx === -1) {
    throw new Error('Ledger entry not found.');
  }

  const cashPaidNum = Number(cashPaidInput);
  if (!Number.isFinite(cashPaidNum) || cashPaidNum < 0 || cashPaidNum > 1_000_000_000) {
    throw new Error('Cash paid must be a valid non-negative number.');
  }

  const current = entries[idx];
  const cashPaid = Math.round(cashPaidNum);
  const math = computeLedgerMath(current.quantity, current.rate, current.commissionPct, cashPaid);

  const updatedEntry: LedgerEntry = {
    ...current,
    cashPaid,
    ...math,
  };

  const updatedEntries = [...entries];
  updatedEntries[idx] = updatedEntry;
  writeLedgerFile(updatedEntries);

  return {
    entry: updatedEntry,
    entries: updatedEntries,
    totals: computeLedgerTotals(updatedEntries),
  };
}

export function deleteLedgerEntry(id: string): {
  entries: LedgerEntry[];
  totals: LedgerTotals;
} {
  const entries = readLedgerFile();
  const filtered = entries.filter((item) => item.id !== id);
  if (filtered.length === entries.length) {
    throw new Error('Ledger entry not found.');
  }
  writeLedgerFile(filtered);
  return {
    entries: filtered,
    totals: computeLedgerTotals(filtered),
  };
}

export function resetLedgerDemo(): {
  entries: LedgerEntry[];
  totals: LedgerTotals;
} {
  const seeded = getSeedEntries();
  writeLedgerFile(seeded);
  return {
    entries: seeded,
    totals: computeLedgerTotals(seeded),
  };
}
