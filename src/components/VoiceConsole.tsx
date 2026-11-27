import { useEffect, useRef, useState } from 'react';
import { Check, Mic, MicOff, Send, Sparkles } from 'lucide-react';
import { SPEECH_LANGUAGES, SpeechLang } from '../../shared/ledgerTypes.ts';
import type { UiCopy } from '../utils/i18n.ts';

interface SampleUtterance {
  id: string;
  label: string;
  lang: SpeechLang;
  text: string;
  hint: string;
}

export const SAMPLE_UTTERANCES: readonly SampleUtterance[] = [
  {
    id: 'hinglish-full',
    label: 'Hinglish Deal',
    lang: 'hi-IN',
    text: 'Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission kaat ke 5000 cash diya, baaki udhaar',
    hint: 'hi-IN',
  },
  {
    id: 'telugu-full',
    label: 'Telugu-English Deal',
    lang: 'te-IN',
    text: 'Lakshmi rythu, 22 basta mirchi, 4500 rate, 3% commission, 30000 cash ichanu, baki udhaar',
    hint: 'te-IN',
  },
  {
    id: 'missing-rate',
    label: 'Missing Rate Deal',
    lang: 'hi-IN',
    text: 'Rajesh kisan, 15 crate tamatar, 3000 cash diya',
    hint: 'Guardrail test',
  },
  {
    id: 'inline-edit',
    label: 'Inline Correction',
    lang: 'hi-IN',
    text: 'Rate 1150 kar do',
    hint: 'Updates rate',
  },
];

export const REGIONAL_SAMPLE_UTTERANCES: readonly SampleUtterance[] = [
  {
    id: 'kannada-sample',
    label: 'ಕನ್ನಡ',
    lang: 'kn-IN',
    text: 'Basavaraj raitha, 20 cheela eerulli, 1250 bele, 3% commission, 10000 nagadu kotte, baki saala',
    hint: 'kn-IN',
  },
  {
    id: 'tamil-sample',
    label: 'தமிழ்',
    lang: 'ta-IN',
    text: 'Murugan vivasayi, 16 mootai vengayam, 1400 vilai, 2% commission, 8000 rokkam kuduthen, baaki kadan',
    hint: 'ta-IN',
  },
  {
    id: 'malayalam-sample',
    label: 'മലയാളം',
    lang: 'ml-IN',
    text: 'Thomas karshakan, 12 chaakku mulaku, 4200 vila, 3% commission, 20000 panam thannu, baaki',
    hint: 'ml-IN',
  },
  {
    id: 'gujarati-sample',
    label: 'ગુજરાતી',
    lang: 'gu-IN',
    text: 'Patel khedut, 25 guni dungri, 950 bhav, 4% commission, 12000 rokda aapya, baki udhaar',
    hint: 'gu-IN',
  },
  {
    id: 'marathi-sample',
    label: 'मराठी',
    lang: 'mr-IN',
    text: 'Ganesh shetkari, 30 goni kanda, 1300 dar, 4% dalali, 15000 rokh dile, baaki udhaar',
    hint: 'mr-IN',
  },
];

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

interface VoiceConsoleProps {
  language: SpeechLang;
  activeUtterance: string;
  t: UiCopy;
  onLanguageChange: (lang: SpeechLang) => void;
  onUtteranceSubmit: (utterance: string, langOverride?: SpeechLang) => void;
  lastModeFeedback: string | null;
}

export function VoiceConsole({
  language,
  activeUtterance,
  t,
  onLanguageChange,
  onUtteranceSubmit,
  lastModeFeedback,
}: VoiceConsoleProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcriptInput, setTranscriptInput] = useState('');
  const [interimText, setInterimText] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalBufferRef = useRef('');

  const speechSupported = getSpeechRecognitionCtor() !== null;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore teardown errors
        }
      }
    };
  }, []);

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
  };

  const startListening = () => {
    setMicError(null);
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicError(t.speechUnsupportedHint);
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = language;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      finalBufferRef.current = '';
      setInterimText('');

      recognition.onresult = (event) => {
        let interim = '';
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalText += ` ${text}`;
          } else {
            interim += ` ${text}`;
          }
        }

        if (finalText.trim()) {
          finalBufferRef.current = `${finalBufferRef.current} ${finalText}`.trim();
          setTranscriptInput(finalBufferRef.current);
          setInterimText('');
        } else {
          setInterimText(interim.trim());
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicError(t.micDeniedError);
        } else if (event.error === 'no-speech') {
          setMicError(t.micNoSpeechError);
        } else if (event.error !== 'aborted') {
          setMicError(t.micGenericError);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        const captured = finalBufferRef.current.trim();
        if (captured) {
          onUtteranceSubmit(captured, language);
          finalBufferRef.current = '';
          setInterimText('');
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setMicError(t.micStartFailedError);
      setIsListening(false);
    }
  };

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = transcriptInput.trim();
    if (!cleaned) return;
    onUtteranceSubmit(cleaned, language);
  };

  const handleSampleClick = (sample: SampleUtterance) => {
    if (isListening) {
      stopListening();
    }
    setMicError(null);
    setTranscriptInput(sample.text);
    onLanguageChange(sample.lang);
    onUtteranceSubmit(sample.text, sample.lang);
  };

  const localizedCoreSamples = SAMPLE_UTTERANCES.map((sample) => {
    if (sample.id === 'hinglish-full') {
      return { ...sample, label: t.sampleHinglishLabel };
    }
    if (sample.id === 'telugu-full') {
      return { ...sample, label: t.sampleTeluguLabel };
    }
    if (sample.id === 'missing-rate') {
      return { ...sample, label: t.sampleMissingRateLabel, hint: t.sampleHintGuardrail };
    }
    if (sample.id === 'inline-edit') {
      return { ...sample, label: t.sampleInlineEditLabel, hint: t.sampleHintUpdatesRate };
    }
    return sample;
  });

  return (
    <section
      id="voice-desk"
      className="scroll-mt-16 rounded-2xl border border-[#e2dfd6] bg-white p-4 sm:p-6"
    >
      <div>
        <h2 className="font-display text-lg font-semibold text-[#163a2e]">
          {t.voiceTitle}
        </h2>
        <p className="mt-0.5 text-sm text-[#5a6d65]">{t.voiceSubtitle}</p>
      </div>

      {/* 8-Language Selector Grid */}
      <div
        role="group"
        aria-label={t.voiceLangAria}
        className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#e2dfd6] bg-[#f6f5f0] p-1.5 sm:grid-cols-4"
      >
        {SPEECH_LANGUAGES.map((opt) => {
          const active = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => onLanguageChange(opt.code)}
              className={`min-h-[44px] sm:min-h-[38px] rounded-lg px-2.5 py-2 sm:py-1.5 text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163a2e] ${
                active
                  ? 'bg-[#163a2e] text-white'
                  : 'text-[#475d54] hover:bg-white/70 hover:text-[#163a2e]'
              }`}
              title={`${opt.label} (${opt.code})`}
            >
              {opt.nativeLabel} · {opt.code.split('-')[0].toUpperCase()}
            </button>
          );
        })}
      </div>

      {/* Push-to-Talk Bar + Manual Transcript Input */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <button
          type="button"
          onClick={handleMicToggle}
          aria-pressed={isListening}
          className={`inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e] ${
            isListening
              ? 'bg-[#c97b36] text-white shadow-sm'
              : 'bg-[#163a2e] text-white hover:bg-[#1f4e3e] active:scale-[0.98]'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-5 w-5" aria-hidden="true" />
              <span>{t.listeningStop}</span>
            </>
          ) : (
            <>
              <Mic className="h-5 w-5" aria-hidden="true" />
              <span>{t.pushToTalk}</span>
            </>
          )}
        </button>

        <form onSubmit={handleManualSubmit} className="flex min-w-0 flex-1 gap-2">
          <label htmlFor="utterance-input" className="sr-only">
            {t.transcriptPlaceholder}
          </label>
          <input
            id="utterance-input"
            type="text"
            value={isListening && interimText ? interimText : transcriptInput}
            onChange={(e) => setTranscriptInput(e.target.value)}
            placeholder={t.transcriptPlaceholder}
            className="min-h-[52px] min-w-0 w-full flex-1 rounded-xl border border-[#d6d2c7] bg-[#faf9f6] px-3.5 py-2.5 text-base sm:text-sm text-[#132a22] placeholder:text-[#7c8c85] focus:border-[#163a2e] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!transcriptInput.trim()}
            className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center gap-1.5 rounded-xl border border-[#d6d2c7] bg-[#f6f5f0] px-4 py-2.5 text-sm font-semibold text-[#163a2e] hover:bg-[#eae7de] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.parseBtn}</span>
          </button>
        </form>
      </div>

      {!speechSupported && !micError && (
        <p className="mt-2.5 text-xs text-[#6f7f78]">{t.speechUnsupportedHint}</p>
      )}

      {micError && (
        <p
          role="status"
          className="mt-3 rounded-lg border border-[#c97b36]/40 bg-[#fdf7ef] px-3.5 py-2 text-xs font-medium text-[#8b4b13]"
        >
          {micError}
        </p>
      )}

      {lastModeFeedback && !micError && (
        <p role="status" className="mt-2.5 text-xs font-medium text-[#163a2e]">
          {lastModeFeedback}
        </p>
      )}

      {/* One-Tap Core Sample Utterances */}
      <div className="mt-5 border-t border-[#ece9e0] pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475d54]">
            <Sparkles className="h-3.5 w-3.5 text-[#c97b36] shrink-0" aria-hidden="true" />
            <span>{t.coreSamplesHeading}</span>
          </span>
          <span className="text-xs text-[#6f7f78] shrink-0">{language}</span>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {localizedCoreSamples.map((sample) => {
            const isSelected = activeUtterance.trim() === sample.text;
            return (
              <button
                key={sample.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSampleClick(sample)}
                className={`flex min-h-[48px] flex-col items-start rounded-xl px-3.5 py-2.5 text-left active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e] ${
                  isSelected
                    ? 'border-2 border-[#163a2e] bg-[#ebf2ee] shadow-xs'
                    : 'border border-[#e2dfd6] bg-[#faf9f6] hover:border-[#163a2e]/40 hover:bg-[#f2f0e8]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs font-semibold text-[#163a2e]">
                  <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[#163a2e] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{sample.label}</span>
                  </span>
                  <span
                    className={
                      isSelected
                        ? 'font-semibold text-[#163a2e] whitespace-nowrap shrink-0'
                        : 'font-normal text-[#6f7f78] whitespace-nowrap shrink-0'
                    }
                  >
                    {isSelected ? `${t.selectedLabel} · ${sample.hint}` : sample.hint}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#4a5e56]">
                  &ldquo;{sample.text}&rdquo;
                </p>
              </button>
            );
          })}
        </div>

        {/* Regional Languages Sample Strip */}
        <div className="mt-3.5">
          <p className="text-xs font-semibold text-[#5a6d65]">{t.regionalSamplesHeading}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {REGIONAL_SAMPLE_UTTERANCES.map((sample) => {
              const isSelected = activeUtterance.trim() === sample.text;
              return (
                <button
                  key={sample.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSampleClick(sample)}
                  title={sample.text}
                  className={`inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border-[#163a2e] bg-[#163a2e] text-white'
                      : 'border-[#e2dfd6] bg-[#faf9f6] text-[#163a2e] hover:border-[#163a2e]/40 hover:bg-[#f2f0e8]'
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  <span>{sample.label}</span>
                  <span className={isSelected ? 'font-normal text-[#c7d3ce]' : 'font-normal text-[#6f7f78]'}>
                    · {sample.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
