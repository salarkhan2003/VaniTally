export type PartyRole = 'Kisan' | 'Buyer';

export type MandiUnit = 'bora' | 'basta' | 'crate' | 'quintal' | 'kilo';

export type SpeechLang =
  | 'hi-IN'
  | 'te-IN'
  | 'kn-IN'
  | 'ta-IN'
  | 'ml-IN'
  | 'gu-IN'
  | 'mr-IN'
  | 'en-IN';

export const SPEECH_LANGUAGES: ReadonlyArray<{
  code: SpeechLang;
  label: string;
  nativeLabel: string;
}> = [
  { code: 'hi-IN', label: 'Hindi / Hinglish', nativeLabel: 'हिन्दी' },
  { code: 'te-IN', label: 'Telugu / English', nativeLabel: 'తెలుగు' },
  { code: 'kn-IN', label: 'Kannada / English', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'ta-IN', label: 'Tamil / English', nativeLabel: 'தமிழ்' },
  { code: 'ml-IN', label: 'Malayalam / English', nativeLabel: 'മലയാളം' },
  { code: 'gu-IN', label: 'Gujarati / English', nativeLabel: 'ગુજરાતી' },
  { code: 'mr-IN', label: 'Marathi / English', nativeLabel: 'मराठी' },
  { code: 'en-IN', label: 'Indian English', nativeLabel: 'English' },
];

export type CriticalField = 'partyName' | 'quantity' | 'rate';

export interface DealDraft {
  partyName: string;
  role: PartyRole;
  quantity: number | null;
  unit: MandiUnit;
  commodity: string;
  rate: number | null;
  commissionPct: number;
  cashPaid: number;
  rawUtterance: string;
  language: SpeechLang;
}

export interface LedgerMath {
  grossAmount: number;
  commissionAmount: number;
  netPayable: number;
  udhaar: number;
}

export interface LedgerEntry extends LedgerMath {
  id: string;
  receiptNo: string;
  partyName: string;
  role: PartyRole;
  quantity: number;
  unit: MandiUnit;
  commodity: string;
  rate: number;
  commissionPct: number;
  cashPaid: number;
  rawUtterance: string;
  language: SpeechLang;
  createdAt: string;
}

export interface LedgerTotals {
  totalVolume: number;
  cashCollected: number;
  pendingUdhaar: number;
  totalCommission: number;
  entryCount: number;
}

export const MANDI_UNITS: readonly MandiUnit[] = [
  'bora',
  'basta',
  'crate',
  'quintal',
  'kilo',
];

export const COMMON_COMMODITIES: readonly string[] = [
  'pyaz',
  'mirchi',
  'tamatar',
  'aloo',
  'dhan',
  'haldi',
];

export function computeLedgerMath(
  quantity: number | null | undefined,
  rate: number | null | undefined,
  commissionPct: number | null | undefined,
  cashPaid: number | null | undefined,
): LedgerMath {
  const safeQty = typeof quantity === 'number' && Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
  const safeRate = typeof rate === 'number' && Number.isFinite(rate) && rate > 0 ? rate : 0;
  const safePct = typeof commissionPct === 'number' && Number.isFinite(commissionPct) && commissionPct >= 0 ? commissionPct : 0;
  const safeCash = typeof cashPaid === 'number' && Number.isFinite(cashPaid) && cashPaid >= 0 ? cashPaid : 0;

  const grossAmount = Math.round(safeQty * safeRate);
  const commissionAmount = Math.round((grossAmount * safePct) / 100);
  const netPayable = Math.max(0, grossAmount - commissionAmount);
  const udhaar = Math.max(0, netPayable - Math.round(safeCash));

  return {
    grossAmount,
    commissionAmount,
    netPayable,
    udhaar,
  };
}

export function computeLedgerTotals(entries: readonly LedgerEntry[]): LedgerTotals {
  let totalVolume = 0;
  let cashCollected = 0;
  let pendingUdhaar = 0;
  let totalCommission = 0;

  for (const entry of entries) {
    totalVolume += entry.grossAmount;
    cashCollected += entry.cashPaid;
    pendingUdhaar += entry.udhaar;
    totalCommission += entry.commissionAmount;
  }

  return {
    totalVolume,
    cashCollected,
    pendingUdhaar,
    totalCommission,
    entryCount: entries.length,
  };
}

export function formatINR(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rounded);
}
