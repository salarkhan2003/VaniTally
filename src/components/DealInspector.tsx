import { AlertTriangle, Check, Eraser, Square, Volume2 } from 'lucide-react';
import {
  COMMON_COMMODITIES,
  computeLedgerMath,
  CriticalField,
  DealDraft,
  formatINR,
  MANDI_UNITS,
  MandiUnit,
  PartyRole,
} from '../../shared/ledgerTypes.ts';
import type { UiCopy } from '../utils/i18n.ts';

interface DealInspectorProps {
  draft: DealDraft;
  missingFields: CriticalField[];
  clarificationPrompt: string | null;
  t: UiCopy;
  onUpdateField: <K extends keyof DealDraft>(field: K, value: DealDraft[K]) => void;
  onReadBack: () => void;
  onStopSpeaking: () => void;
  onSpeakPrompt: () => void;
  onClearDraft: () => void;
  onConfirmSave: () => void;
  isSaving: boolean;
  saveError: string | null;
  isSpeaking: boolean;
  isVoiceLoading: boolean;
}

export function DealInspector({
  draft,
  missingFields,
  clarificationPrompt,
  t,
  onUpdateField,
  onReadBack,
  onStopSpeaking,
  onSpeakPrompt,
  onClearDraft,
  onConfirmSave,
  isSaving,
  saveError,
  isSpeaking,
  isVoiceLoading,
}: DealInspectorProps) {
  const math = computeLedgerMath(
    draft.quantity,
    draft.rate,
    draft.commissionPct,
    draft.cashPaid,
  );

  const hasDraftActivity = Boolean(
    draft.partyName.trim() ||
      draft.quantity !== null ||
      draft.rate !== null ||
      draft.cashPaid > 0 ||
      draft.rawUtterance.trim(),
  );

  const isPartyMissing = hasDraftActivity && missingFields.includes('partyName');
  const isQtyMissing = hasDraftActivity && missingFields.includes('quantity');
  const isRateMissing = hasDraftActivity && missingFields.includes('rate');
  const canSave = hasDraftActivity && missingFields.length === 0 && !isSaving;

  return (
    <section
      id="deal-inspector"
      className="scroll-mt-16 rounded-2xl border border-[#e2dfd6] bg-white p-4 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-lg font-semibold text-[#163a2e]">
            {t.inspectorTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[#5a6d65]">{t.inspectorSubtitle}</p>
        </div>
        {hasDraftActivity && (
          <button
            type="button"
            onClick={onClearDraft}
            className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-[#e2dfd6] bg-[#faf9f6] px-3 py-1.5 text-xs font-medium text-[#475d54] hover:bg-[#efede6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.clearBtn}</span>
          </button>
        )}
      </div>

      {/* Ambiguity & Missing Critical Field Guardrail */}
      {hasDraftActivity && clarificationPrompt && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-[#c97b36]/60 bg-[#fdf6ec] p-3.5 sm:p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#b56422]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold text-[#8b4b13]">{t.clarificationTitle}</p>
                <p className="mt-1 text-sm text-[#5c3611]">{clarificationPrompt}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onSpeakPrompt}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#c97b36]/40 bg-white px-3.5 py-2 text-xs font-semibold text-[#8b4b13] hover:bg-[#faecd9] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{isVoiceLoading ? t.preparingShort : t.speakPromptBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Editable Parsed Field Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {/* Party Name */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="field-party-name"
              className="text-xs font-semibold text-[#3d544b] truncate"
            >
              {t.partyNameLabel}
            </label>
            {isPartyMissing && (
              <span className="text-xs font-semibold text-[#b56422] whitespace-nowrap shrink-0">
                {t.requiredTag}
              </span>
            )}
          </div>
          <input
            id="field-party-name"
            type="text"
            value={draft.partyName}
            onChange={(e) => onUpdateField('partyName', e.target.value)}
            placeholder={t.partyNamePlaceholder}
            className={`min-h-[44px] w-full rounded-xl border px-3 py-2 text-base sm:text-sm font-medium text-[#132a22] focus:outline-none ${
              isPartyMissing
                ? 'border-[#c97b36] bg-[#fdf6ec] focus:border-[#b56422]'
                : 'border-[#d6d2c7] bg-[#faf9f6] focus:border-[#163a2e] focus:bg-white'
            }`}
          />
        </div>

        {/* Role */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#3d544b]">{t.partyRoleLabel}</span>
          <div
            role="group"
            aria-label={t.partyRoleLabel}
            className="grid min-h-[44px] grid-cols-2 gap-1 rounded-xl border border-[#d6d2c7] bg-[#f6f5f0] p-1"
          >
            {(['Kisan', 'Buyer'] as PartyRole[]).map((roleOpt) => {
              const active = draft.role === roleOpt;
              return (
                <button
                  key={roleOpt}
                  type="button"
                  onClick={() => onUpdateField('role', roleOpt)}
                  className={`rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#163a2e] text-white'
                      : 'text-[#475d54] hover:text-[#163a2e]'
                  }`}
                >
                  {roleOpt === 'Kisan' ? t.roleKisanLabel : t.roleBuyerLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity + Unit */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="field-quantity"
              className="text-xs font-semibold text-[#3d544b] truncate"
            >
              {t.qtyUnitLabel}
            </label>
            {isQtyMissing && (
              <span className="text-xs font-semibold text-[#b56422] whitespace-nowrap shrink-0">
                {t.requiredTag}
              </span>
            )}
          </div>
          <div className="flex min-w-0 gap-2">
            <input
              id="field-quantity"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={draft.quantity ?? ''}
              onChange={(e) => {
                const v = e.target.value;
                onUpdateField('quantity', v === '' ? null : Math.max(0, Number(v)));
              }}
              placeholder={t.qtyPlaceholder}
              className={`min-h-[44px] min-w-0 flex-1 rounded-xl border px-3 py-2 font-mono text-base sm:text-sm font-medium text-[#132a22] tabular-nums focus:outline-none ${
                isQtyMissing
                  ? 'border-[#c97b36] bg-[#fdf6ec] focus:border-[#b56422]'
                  : 'border-[#d6d2c7] bg-[#faf9f6] focus:border-[#163a2e] focus:bg-white'
              }`}
            />
            <label htmlFor="field-unit" className="sr-only">
              {t.qtyUnitLabel}
            </label>
            <select
              id="field-unit"
              value={draft.unit}
              onChange={(e) => onUpdateField('unit', e.target.value as MandiUnit)}
              className="min-h-[44px] shrink-0 rounded-xl border border-[#d6d2c7] bg-[#faf9f6] px-2.5 py-2 text-base sm:text-sm font-medium text-[#132a22] focus:border-[#163a2e] focus:bg-white focus:outline-none"
            >
              {MANDI_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Commodity */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="field-commodity"
            className="text-xs font-semibold text-[#3d544b]"
          >
            {t.commodityLabel}
          </label>
          <input
            id="field-commodity"
            list="mandi-commodities"
            type="text"
            value={draft.commodity}
            onChange={(e) => onUpdateField('commodity', e.target.value)}
            placeholder={t.commodityPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[#d6d2c7] bg-[#faf9f6] px-3 py-2 text-base sm:text-sm font-medium capitalize text-[#132a22] focus:border-[#163a2e] focus:bg-white focus:outline-none"
          />
          <datalist id="mandi-commodities">
            {COMMON_COMMODITIES.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </div>

        {/* Rate per Unit */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="field-rate"
              className="text-xs font-semibold text-[#3d544b] truncate"
            >
              {t.ratePerLabel} {draft.unit} (₹)
            </label>
            {isRateMissing && (
              <span className="text-xs font-semibold text-[#b56422] whitespace-nowrap shrink-0">
                {t.missingRateTag}
              </span>
            )}
          </div>
          <input
            id="field-rate"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={draft.rate ?? ''}
            onChange={(e) => {
              const v = e.target.value;
              onUpdateField('rate', v === '' ? null : Math.max(0, Number(v)));
            }}
            placeholder="e.g., 1100"
            className={`min-h-[44px] w-full rounded-xl border px-3 py-2 font-mono text-base sm:text-sm font-medium text-[#132a22] tabular-nums focus:outline-none ${
              isRateMissing
                ? 'border-[#c97b36] bg-[#fdf6ec] focus:border-[#b56422]'
                : 'border-[#d6d2c7] bg-[#faf9f6] focus:border-[#163a2e] focus:bg-white'
            }`}
          />
        </div>

        {/* Commission & Cash Paid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-w-0 flex-col gap-1.5">
            <label
              htmlFor="field-commission"
              className="text-xs font-semibold text-[#3d544b] truncate"
            >
              {t.commissionLabel}
            </label>
            <input
              id="field-commission"
              type="number"
              inputMode="decimal"
              min="0"
              max="50"
              step="0.5"
              value={draft.commissionPct}
              onChange={(e) =>
                onUpdateField(
                  'commissionPct',
                  Math.min(50, Math.max(0, Number(e.target.value) || 0)),
                )
              }
              className="min-h-[44px] w-full min-w-0 rounded-xl border border-[#d6d2c7] bg-[#faf9f6] px-3 py-2 font-mono text-base sm:text-sm font-medium text-[#132a22] tabular-nums focus:border-[#163a2e] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1.5">
            <label
              htmlFor="field-cash"
              className="text-xs font-semibold text-[#3d544b] truncate"
            >
              {t.cashPaidLabel}
            </label>
            <input
              id="field-cash"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={draft.cashPaid}
              onChange={(e) =>
                onUpdateField('cashPaid', Math.max(0, Number(e.target.value) || 0))
              }
              className="min-h-[44px] w-full min-w-0 rounded-xl border border-[#d6d2c7] bg-[#faf9f6] px-3 py-2 font-mono text-base sm:text-sm font-medium text-[#132a22] tabular-nums focus:border-[#163a2e] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Deterministic Ledger Calculation Breakdown */}
      <div className="mt-5 rounded-xl border border-[#e2dfd6] bg-[#faf9f6] p-4">
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-sm sm:grid-cols-4 sm:gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#5a6d65] truncate">{t.grossAmountLabel}</p>
            <p className="mt-0.5 font-mono text-base font-semibold text-[#132a22] tabular-nums truncate">
              {formatINR(math.grossAmount)}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#5a6d65] truncate">
              {t.commissionShortLabel} ({draft.commissionPct}%)
            </p>
            <p className="mt-0.5 font-mono text-base font-semibold text-[#475d54] tabular-nums truncate">
              -{formatINR(math.commissionAmount)}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#5a6d65] truncate">{t.netPayableLabel}</p>
            <p className="mt-0.5 font-mono text-base font-bold text-[#163a2e] tabular-nums truncate">
              {formatINR(math.netPayable)}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#5a6d65] truncate">{t.baakiUdhaarLabel}</p>
            <p
              className={`mt-0.5 font-mono text-base font-bold tabular-nums truncate ${
                math.udhaar > 0 ? 'text-[#b56422]' : 'text-[#163a2e]'
              }`}
            >
              {formatINR(math.udhaar)}
            </p>
          </div>
        </div>
      </div>

      {saveError && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-700">
          {saveError}
        </p>
      )}

      {/* Read Back & Confirm Action Bar */}
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={isSpeaking || isVoiceLoading ? onStopSpeaking : onReadBack}
          disabled={!hasDraftActivity && !isSpeaking && !isVoiceLoading}
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 ${
            isSpeaking || isVoiceLoading
              ? 'border-[#c97b36] bg-[#fdf6ec] text-[#8b4b13] hover:bg-[#faecd9]'
              : 'border-[#d6d2c7] bg-white text-[#163a2e] hover:bg-[#f2f0e8]'
          }`}
        >
          {isSpeaking ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{t.stopVoiceBtn}</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>{isVoiceLoading ? t.preparingVoice : t.readBackBtn}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onConfirmSave}
          disabled={!canSave}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.99] disabled:bg-[#b8c1bc] disabled:cursor-not-allowed transition-all whitespace-nowrap cursor-pointer"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {isSaving
              ? t.savingEntryBtn
              : missingFields.length > 0 && hasDraftActivity
                ? t.resolveFieldsBtn
                : t.confirmSaveBtn}
          </span>
        </button>
      </div>
    </section>
  );
}
