import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Square, Volume2 } from 'lucide-react';
import { DealDraft, LedgerEntry } from '../../shared/ledgerTypes.ts';
import { formatWhatsAppPatti } from '../utils/mandiParser.ts';
import type { UiCopy } from '../utils/i18n.ts';

interface PattiPreviewProps {
  draft: DealDraft;
  selectedEntry: LedgerEntry | null;
  t: UiCopy;
  onClearSelectedEntry: () => void;
  onReadReceipt: (deal: DealDraft | LedgerEntry) => void;
  onStopSpeaking: () => void;
  isSpeaking: boolean;
  isVoiceLoading: boolean;
}

export function PattiPreview({
  draft,
  selectedEntry,
  t,
  onClearSelectedEntry,
  onReadReceipt,
  onStopSpeaking,
  isSpeaking,
  isVoiceLoading,
}: PattiPreviewProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const activeSource = selectedEntry ?? draft;
  const pattiText = formatWhatsAppPatti(activeSource);
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(pattiText)}`;

  const handleCopy = async () => {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(pattiText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = pattiText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopyError(t.clipboardBlockedError);
      }
    }
  };

  return (
    <section
      id="whatsapp-patti"
      className="scroll-mt-16 rounded-2xl border border-[#e2dfd6] bg-white overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 bg-[#163a2e] px-4 py-3.5 text-[#f6f5f0] sm:px-5">
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="h-4 w-4 shrink-0 text-[#e4a66a]" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold truncate">{t.pattiTitle}</h2>
            <p className="text-xs text-[#c7d3ce] truncate">
              {selectedEntry
                ? `${t.pattiSavedSlipPrefix} ${selectedEntry.receiptNo} · ${selectedEntry.partyName}`
                : draft.partyName.trim()
                  ? `${t.pattiActiveDraftPrefix} · ${draft.partyName.trim()}`
                  : t.pattiActiveDraftDefault}
            </p>
          </div>
        </div>

        {selectedEntry && (
          <button
            type="button"
            onClick={onClearSelectedEntry}
            className="min-h-[36px] rounded-lg border border-white/25 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.backToDraftBtn}
          </button>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <pre className="overflow-x-auto rounded-xl border border-[#e2dfd6] bg-[#faf9f6] p-3.5 font-mono text-xs leading-relaxed text-[#132a22] whitespace-pre-wrap break-words sm:text-[13px]">
          {pattiText}
        </pre>

        {copyError && (
          <p role="alert" className="mt-2 text-xs text-[#b56422]">
            {copyError}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#c97b36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#b56a28] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.copiedPattiBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.copyPattiBtn}</span>
              </>
            )}
          </button>

          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.shareWhatsAppBtn}</span>
          </a>

          <button
            type="button"
            onClick={() =>
              isSpeaking || isVoiceLoading
                ? onStopSpeaking()
                : onReadReceipt(activeSource)
            }
            className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isSpeaking || isVoiceLoading
                ? 'border-[#c97b36] bg-[#fdf6ec] text-[#8b4b13] hover:bg-[#faecd9]'
                : 'border-[#d6d2c7] bg-white text-[#163a2e] hover:bg-[#f2f0e8]'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                <span>{t.stopVoiceBtn}</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isVoiceLoading ? t.preparingShort : t.readPattiBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
