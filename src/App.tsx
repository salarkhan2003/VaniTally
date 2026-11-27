import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  computeLedgerTotals,
  DealDraft,
  LedgerEntry,
  LedgerTotals,
  SPEECH_LANGUAGES,
  SpeechLang,
} from '../shared/ledgerTypes.ts';
import {
  createEmptyDraft,
  evaluateDraftCompleteness,
  formatSpokenConfirmation,
  parseMandiUtterance,
} from './utils/mandiParser.ts';
import { formatLocalizedClarification, getUiCopy } from './utils/i18n.ts';
import { TopBar } from './components/TopBar.tsx';
import { SummaryStrip } from './components/SummaryStrip.tsx';
import { VoiceConsole } from './components/VoiceConsole.tsx';
import { DealInspector } from './components/DealInspector.tsx';
import { PattiPreview } from './components/PattiPreview.tsx';
import { LedgerList } from './components/LedgerList.tsx';
import { AboutPage } from './components/AboutPage.tsx';
import { LanguagePicker } from './components/LanguagePicker.tsx';
import {
  ActivePage,
  MobileBottomNav,
  MobileTabId,
} from './components/MobileBottomNav.tsx';

const UI_LANG_STORAGE_KEY = 'vanitally_ui_lang';
const VALID_LANG_SET = new Set<string>(SPEECH_LANGUAGES.map((l) => l.code));

const EMPTY_TOTALS: LedgerTotals = {
  totalVolume: 0,
  cashCollected: 0,
  pendingUdhaar: 0,
  totalCommission: 0,
  entryCount: 0,
};

function getInitialPage(): ActivePage {
  if (typeof window !== 'undefined' && window.location.hash === '#about') {
    return 'about';
  }
  return 'desk';
}

function getInitialUiLanguage(): SpeechLang {
  if (typeof window === 'undefined') return 'en-IN';
  try {
    const saved = window.localStorage.getItem(UI_LANG_STORAGE_KEY);
    if (saved && VALID_LANG_SET.has(saved)) {
      return saved as SpeechLang;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'en-IN';
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getInitialPage);
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTabId>(() =>
    getInitialPage() === 'about' ? 'about' : 'voice',
  );
  const [uiLanguage, setUiLanguage] = useState<SpeechLang>(getInitialUiLanguage);
  const [language, setLanguage] = useState<SpeechLang>(() => {
    const initial = getInitialUiLanguage();
    return initial === 'en-IN' ? 'hi-IN' : initial;
  });
  const [draft, setDraft] = useState<DealDraft>(() =>
    createEmptyDraft(getInitialUiLanguage() === 'en-IN' ? 'hi-IN' : getInitialUiLanguage()),
  );
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [totals, setTotals] = useState<LedgerTotals>(EMPTY_TOTALS);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [lastModeFeedback, setLastModeFeedback] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isVoiceLoading, setIsVoiceLoading] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const ttsAbortRef = useRef<AbortController | null>(null);

  const t = useMemo(() => getUiCopy(uiLanguage), [uiLanguage]);

  useEffect(() => {
    document.documentElement.lang = uiLanguage;
    try {
      window.localStorage.setItem(UI_LANG_STORAGE_KEY, uiLanguage);
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [uiLanguage]);

  const stopSpeaking = useCallback(() => {
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setIsVoiceLoading(false);
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [stopSpeaking]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') {
        setActivePage('about');
        setActiveMobileTab('about');
      } else {
        setActivePage('desk');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const fetchLedger = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const res = await fetch('/api/ledger');
      if (!res.ok) {
        throw new Error(`Failed to fetch ledger (${res.status})`);
      }
      const data = await res.json();
      const loadedEntries: LedgerEntry[] = Array.isArray(data.entries) ? data.entries : [];
      setEntries(loadedEntries);
      setTotals(data.totals ?? computeLedgerTotals(loadedEntries));
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load Mandi ledger.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLedger();
  }, [fetchLedger]);

  const speakText = useCallback(
    async (text: string, lang: SpeechLang) => {
      const cleaned = text.trim();
      if (!cleaned) return;

      stopSpeaking();
      setVoiceError(null);
      setIsVoiceLoading(true);

      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      const audio = audioRef.current;
      const controller = new AbortController();
      ttsAbortRef.current = controller;

      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleaned, language: lang }),
          signal: controller.signal,
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || typeof data.audioBase64 !== 'string') {
          throw new Error(
            typeof data.error === 'string'
              ? data.error
              : 'Unable to generate natural voice audio.',
          );
        }

        if (controller.signal.aborted) return;

        const objectUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
        if (audioUrlRef.current) {
          URL.revokeObjectURL(audioUrlRef.current);
        }
        audioUrlRef.current = objectUrl;

        audio.src = objectUrl;
        audio.onplay = () => {
          setIsVoiceLoading(false);
          setIsSpeaking(true);
        };
        audio.onended = () => {
          setIsSpeaking(false);
          if (audioUrlRef.current === objectUrl) {
            URL.revokeObjectURL(objectUrl);
            audioUrlRef.current = null;
          }
        };
        audio.onerror = () => {
          setIsVoiceLoading(false);
          setIsSpeaking(false);
          setVoiceError('Audio playback could not start on this device. Tap Read Back to retry.');
        };

        await audio.play();
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setIsVoiceLoading(false);
        setIsSpeaking(false);
        setVoiceError(
          err instanceof Error
            ? err.message
            : 'Unable to play natural voice read-back right now.',
        );
      } finally {
        if (ttsAbortRef.current === controller) {
          ttsAbortRef.current = null;
        }
      }
    },
    [stopSpeaking],
  );

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigatePage = useCallback(
    (page: ActivePage, sectionId?: string) => {
      setActivePage(page);
      if (page === 'about') {
        setActiveMobileTab('about');
        if (window.location.hash !== '#about') {
          window.history.replaceState(null, '', '#about');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (window.location.hash === '#about') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      if (sectionId === 'whatsapp-patti') {
        setActiveMobileTab('patti');
      } else if (sectionId === 'mandi-ledger') {
        setActiveMobileTab('ledger');
      } else {
        setActiveMobileTab('voice');
      }

      scrollToSection(sectionId);
    },
    [scrollToSection],
  );

  const handleMobileTabSelect = useCallback(
    (tab: MobileTabId) => {
      setActiveMobileTab(tab);
      if (tab === 'about') {
        handleNavigatePage('about');
        return;
      }
      const sectionMap: Record<Exclude<MobileTabId, 'about'>, string> = {
        voice: 'voice-desk',
        patti: 'whatsapp-patti',
        ledger: 'mandi-ledger',
      };
      handleNavigatePage('desk', sectionMap[tab]);
    },
    [handleNavigatePage],
  );

  const handleUiLanguageChange = useCallback((nextLang: SpeechLang) => {
    setUiLanguage(nextLang);
    setLanguage(nextLang);
    setDraft((prev) => ({ ...prev, language: nextLang }));
    setLastModeFeedback(null);
  }, []);

  const hasDraftActivity = useMemo(
    () =>
      Boolean(
        draft.partyName.trim() ||
          draft.quantity !== null ||
          draft.rate !== null ||
          draft.cashPaid > 0 ||
          draft.rawUtterance.trim(),
      ),
    [draft],
  );

  const { missingFields, clarificationPrompt } = useMemo(() => {
    if (!hasDraftActivity) {
      return { missingFields: [], clarificationPrompt: null };
    }
    const evaluated = evaluateDraftCompleteness(draft);
    return {
      missingFields: evaluated.missingFields,
      clarificationPrompt: formatLocalizedClarification(
        evaluated.missingFields,
        draft,
        uiLanguage,
      ),
    };
  }, [draft, hasDraftActivity, uiLanguage]);

  const selectedEntry = useMemo(
    () => entries.find((e) => e.id === selectedEntryId) ?? null,
    [entries, selectedEntryId],
  );

  const handleLanguageChange = (nextLang: SpeechLang) => {
    setLanguage(nextLang);
    setDraft((prev) => ({ ...prev, language: nextLang }));
  };

  const handleUtteranceSubmit = (utterance: string, langOverride?: SpeechLang) => {
    const activeLang = langOverride ?? language;
    const result = parseMandiUtterance(utterance, activeLang, draft);

    setDraft(result.draft);
    setSelectedEntryId(null);
    setSaveError(null);
    setVoiceError(null);

    if (result.isInlineEdit && result.updatedFields.length > 0) {
      setLastModeFeedback(
        `${t.feedbackInlineUpdate} (${result.updatedFields.join(', ')})`,
      );
    } else if (result.missingFields.length > 0) {
      setLastModeFeedback(t.feedbackPartialDeal);
    } else {
      setLastModeFeedback(t.feedbackParsedClean);
    }
  };

  const handleUpdateField = <K extends keyof DealDraft>(field: K, value: DealDraft[K]) => {
    setSaveError(null);
    setSelectedEntryId(null);
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClearDraft = () => {
    stopSpeaking();
    setDraft(createEmptyDraft(language));
    setSaveError(null);
    setVoiceError(null);
    setLastModeFeedback(null);
  };

  const handleReadBackDraft = () => {
    const script = formatSpokenConfirmation(draft, missingFields);
    void speakText(script, draft.language);
  };

  const handleSpeakPrompt = () => {
    if (clarificationPrompt) {
      void speakText(clarificationPrompt, uiLanguage);
    }
  };

  const handleReadReceipt = (deal: DealDraft | LedgerEntry) => {
    const script = formatSpokenConfirmation(deal, []);
    void speakText(script, deal.language);
  };

  const handleConfirmSave = async () => {
    if (missingFields.length > 0) return;

    setIsSaving(true);
    setSaveError(null);
    setVoiceError(null);
    try {
      const res = await fetch('/api/ledger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save entry.');
      }

      setEntries(data.entries);
      setTotals(data.totals);
      setSelectedEntryId(data.entry.id);
      setDraft(createEmptyDraft(language));
      setLastModeFeedback(
        `${t.feedbackSavedPrefix} ${data.entry.receiptNo} (${data.entry.partyName}). ${t.feedbackSavedSuffix}`,
      );

      const confirmationSpeech = formatSpokenConfirmation(data.entry, []);
      void speakText(confirmationSpeech, data.entry.language);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Unable to save entry.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSettleCash = async (entry: LedgerEntry, newCashPaid: number) => {
    setLoadError(null);
    try {
      const res = await fetch(`/api/ledger/${encodeURIComponent(entry.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cashPaid: newCashPaid }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to settle entry.');
      }
      setEntries(data.entries);
      setTotals(data.totals);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not settle Udhaar.');
    }
  };

  const handleDeleteEntry = async (id: string) => {
    setLoadError(null);
    try {
      const res = await fetch(`/api/ledger/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete entry.');
      }
      setEntries(data.entries);
      setTotals(data.totals);
      if (selectedEntryId === id) {
        setSelectedEntryId(null);
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not delete ledger entry.');
    }
  };

  const handleResetDemo = async () => {
    stopSpeaking();
    setIsResetting(true);
    setLoadError(null);
    setVoiceError(null);
    try {
      const res = await fetch('/api/ledger/reset', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Reset failed.');
      }
      setEntries(data.entries);
      setTotals(data.totals);
      setSelectedEntryId(null);
      setDraft(createEmptyDraft(language));
      setLastModeFeedback(t.feedbackDemoRestored);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not reset demo ledger.');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#f6f5f0] text-[#132a22]">
      <TopBar
        activePage={activePage}
        t={t}
        onNavigatePage={handleNavigatePage}
        onResetDemo={handleResetDemo}
        isResetting={isResetting}
      />

      <main className="mx-auto max-w-7xl px-4 pt-5 pb-24 sm:px-6 sm:pt-6 md:pb-10 lg:px-8 lg:py-8">
        {activePage === 'about' ? (
          <AboutPage
            uiLanguage={uiLanguage}
            t={t}
            onUiLanguageChange={handleUiLanguageChange}
            onBackToDesk={() => handleNavigatePage('desk', 'top')}
          />
        ) : (
          <>
            {/* Focused Workspace Title + Interface Language Switcher */}
            <div className="mb-5 sm:mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#163a2e] sm:text-3xl text-balance leading-snug">
                  {t.deskTitle}
                </h1>
                <p className="mt-1 text-sm text-[#475d54]">{t.deskSubtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <LanguagePicker
                  uiLanguage={uiLanguage}
                  label={t.interfaceLanguageLabel}
                  onChange={handleUiLanguageChange}
                />
                <button
                  type="button"
                  onClick={() => handleNavigatePage('about')}
                  className="min-h-[44px] px-1 text-xs font-semibold text-[#163a2e] underline underline-offset-4 hover:text-[#b56422] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.howItWorksLink}
                </button>
              </div>
            </div>

            {loadError && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {loadError}
              </div>
            )}

            {voiceError && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-[#c97b36]/50 bg-[#fdf6ec] px-4 py-3 text-sm text-[#8b4b13]"
              >
                {voiceError}
              </div>
            )}

            {/* Running Totals Strip */}
            <SummaryStrip totals={totals} isLoading={isLoading} t={t} />

            {/* 2-Column Workspace Grid */}
            <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Voice Capture + Active Deal Inspector */}
              <div className="space-y-5 sm:space-y-6 lg:col-span-6">
                <VoiceConsole
                  language={language}
                  activeUtterance={draft.rawUtterance}
                  t={t}
                  onLanguageChange={handleLanguageChange}
                  onUtteranceSubmit={handleUtteranceSubmit}
                  lastModeFeedback={lastModeFeedback}
                />

                <DealInspector
                  draft={draft}
                  missingFields={missingFields}
                  clarificationPrompt={clarificationPrompt}
                  t={t}
                  onUpdateField={handleUpdateField}
                  onReadBack={handleReadBackDraft}
                  onStopSpeaking={stopSpeaking}
                  onSpeakPrompt={handleSpeakPrompt}
                  onClearDraft={handleClearDraft}
                  onConfirmSave={handleConfirmSave}
                  isSaving={isSaving}
                  saveError={saveError}
                  isSpeaking={isSpeaking}
                  isVoiceLoading={isVoiceLoading}
                />
              </div>

              {/* Right Column: WhatsApp Patti Preview + Confirmed Ledger */}
              <div className="space-y-5 sm:space-y-6 lg:col-span-6">
                <PattiPreview
                  draft={draft}
                  selectedEntry={selectedEntry}
                  t={t}
                  onClearSelectedEntry={() => setSelectedEntryId(null)}
                  onReadReceipt={handleReadReceipt}
                  onStopSpeaking={stopSpeaking}
                  isSpeaking={isSpeaking}
                  isVoiceLoading={isVoiceLoading}
                />

                <LedgerList
                  entries={entries}
                  isLoading={isLoading}
                  selectedEntryId={selectedEntryId}
                  t={t}
                  onSelectEntry={(entry) => {
                    setSelectedEntryId(entry.id);
                    if (window.innerWidth < 1024) {
                      scrollToSection('whatsapp-patti');
                    }
                  }}
                  onSettleCash={handleSettleCash}
                  onDeleteEntry={handleDeleteEntry}
                />
              </div>
            </div>
          </>
        )}
      </main>

      <MobileBottomNav
        activePage={activePage}
        activeTab={activeMobileTab}
        t={t}
        onSelectTab={handleMobileTabSelect}
      />
    </div>
  );
}
