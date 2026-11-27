import { Globe } from 'lucide-react';
import { SPEECH_LANGUAGES, SpeechLang } from '../../shared/ledgerTypes.ts';

interface LanguagePickerProps {
  uiLanguage: SpeechLang;
  label: string;
  onChange: (lang: SpeechLang) => void;
  id?: string;
}

export function LanguagePicker({
  uiLanguage,
  label,
  onChange,
  id = 'ui-language-select',
}: LanguagePickerProps) {
  return (
    <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#d6d2c7] bg-white px-3 py-1.5 shadow-2xs">
      <Globe className="h-4 w-4 shrink-0 text-[#163a2e]" aria-hidden="true" />
      <label
        htmlFor={id}
        className="text-xs font-semibold text-[#5a6d65] whitespace-nowrap shrink-0"
      >
        {label}
      </label>
      <select
        id={id}
        value={uiLanguage}
        onChange={(e) => onChange(e.target.value as SpeechLang)}
        aria-label={label}
        className="min-h-[32px] bg-transparent pr-1 text-sm sm:text-xs font-semibold text-[#163a2e] focus:outline-none cursor-pointer"
      >
        {SPEECH_LANGUAGES.map((opt) => (
          <option key={opt.code} value={opt.code}>
            {opt.nativeLabel} ({opt.code.split('-')[0].toUpperCase()})
          </option>
        ))}
      </select>
    </div>
  );
}
