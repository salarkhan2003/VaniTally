import { ArrowLeft, CheckCircle2, FileText, Globe, Mic, ShieldCheck, Volume2 } from 'lucide-react';
import { SPEECH_LANGUAGES, SpeechLang } from '../../shared/ledgerTypes.ts';
import type { UiCopy } from '../utils/i18n.ts';
import { LanguagePicker } from './LanguagePicker.tsx';

interface AboutPageProps {
  uiLanguage: SpeechLang;
  t: UiCopy;
  onUiLanguageChange: (lang: SpeechLang) => void;
  onBackToDesk: () => void;
}

const LANGUAGE_EXAMPLES: Record<string, string> = {
  'hi-IN': 'Suresh kisan, 18 bora pyaz, 1100 ka bhav, 4% commission, 5000 cash diya',
  'te-IN': 'Lakshmi rythu, 22 basta mirchi, 4500 rate, 3% commission, 30000 cash ichanu',
  'kn-IN': 'Basavaraj raitha, 20 cheela eerulli, 1250 bele, 3% commission, 10000 nagadu kotte',
  'ta-IN': 'Murugan vivasayi, 16 mootai vengayam, 1400 vilai, 2% commission, 8000 rokkam kuduthen',
  'ml-IN': 'Thomas karshakan, 12 chaakku mulaku, 4200 vila, 3% commission, 20000 panam thannu',
  'gu-IN': 'Patel khedut, 25 guni dungri, 950 bhav, 4% commission, 12000 rokda aapya',
  'mr-IN': 'Ganesh shetkari, 30 goni kanda, 1300 dar, 4% dalali, 15000 rokh dile',
  'en-IN': 'Mahadev buyer, 10 quintal haldi, 7200 rate, 2% commission, 40000 cash paid',
};

const STEP_NUMBERS = ['01.', '02.', '03.', '04.'] as const;

export function AboutPage({
  uiLanguage,
  t,
  onUiLanguageChange,
  onBackToDesk,
}: AboutPageProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-8 sm:space-y-10">
      {/* Top Language Bar on About Page */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold text-[#b56422]">{t.aboutKicker}</p>
        <LanguagePicker
          id="about-ui-language-select"
          uiLanguage={uiLanguage}
          label={t.interfaceLanguageLabel}
          onChange={onUiLanguageChange}
        />
      </div>

      {/* Intro Hero */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#163a2e] sm:text-4xl text-balance leading-snug">
              {t.aboutHeroTitle}
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3d544b] sm:text-base">
              {t.aboutHeroBody}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToDesk}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.openDesk}</span>
          </button>
        </div>

        {/* Plain-language highlight strip */}
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#ece9e0] pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <Mic className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">{t.aboutHighlight1Title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                {t.aboutHighlight1Body}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Volume2 className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">{t.aboutHighlight2Title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                {t.aboutHighlight2Body}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">{t.aboutHighlight3Title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                {t.aboutHighlight3Body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Exists: Simple Before vs After */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        <div className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#6f7f78]">{t.aboutChallengeKicker}</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e]">
            {t.aboutChallengeTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3d544b]">
            {t.aboutChallengePoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b56422]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#163a2e]">{t.aboutSolutionKicker}</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e]">
            {t.aboutSolutionTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3d544b]">
            {t.aboutSolutionPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#163a2e]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4-Step Walkthrough */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#b56422]">{t.aboutStepsKicker}</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e] sm:text-2xl">
            {t.aboutStepsTitle}
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {t.aboutSteps.map((step, idx) => (
            <div key={STEP_NUMBERS[idx]} className="border-t border-[#ece9e0] pt-4">
              <h3 className="font-display text-base font-semibold text-[#163a2e]">
                <span className="mr-1.5 font-mono text-sm text-[#b56422]">
                  {STEP_NUMBERS[idx]}
                </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475d54]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Languages & Example Phrases */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-semibold text-[#163a2e] sm:text-2xl">
              {t.aboutLangTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5a6d65]">{t.aboutLangSubtitle}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SPEECH_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => onUiLanguageChange(lang.code)}
              className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                uiLanguage === lang.code
                  ? 'border-[#163a2e] bg-[#ebf2ee]'
                  : 'border-[#ece9e0] bg-[#faf9f6] hover:border-[#163a2e]/40'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#163a2e]">{lang.label}</p>
                <span className="text-xs font-medium text-[#5a6d65] whitespace-nowrap shrink-0">
                  {lang.nativeLabel} · {lang.code}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#3d544b]">
                &ldquo;{LANGUAGE_EXAMPLES[lang.code]}&rdquo;
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Plain-English Mandi Glossary */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <FileText className="mt-1 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-semibold text-[#163a2e] sm:text-2xl">
              {t.aboutGlossaryTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5a6d65]">{t.aboutGlossarySubtitle}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {t.aboutGlossary.map((item) => (
            <div key={item.term} className="border-t border-[#ece9e0] pt-4">
              <dt className="text-sm font-bold text-[#132a22]">{item.term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#475d54]">{item.meaning}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#ece9e0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#475d54]">{t.aboutFooterPrompt}</p>
          <button
            type="button"
            onClick={onBackToDesk}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToDeskBtn}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
