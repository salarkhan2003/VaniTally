import { ArrowLeft, CheckCircle2, FileText, Globe, Mic, ShieldCheck, Volume2 } from 'lucide-react';
import { SPEECH_LANGUAGES } from '../../shared/ledgerTypes.ts';

interface AboutPageProps {
  onBackToDesk: () => void;
}

const STEPS = [
  {
    number: '01.',
    title: 'Speak or Tap a Deal',
    description:
      'Choose your local language and speak the transaction naturally—farmer or buyer name, bags or crates, crop, rate, commission, and cash paid. No microphone? Tap any sample utterance or type directly.',
  },
  {
    number: '02.',
    title: 'Automatic Safety Check & Quick Edits',
    description:
      'If a key detail like the per-bag rate is missing, VaniTally pauses saving and highlights the field in amber. Just say "Rate 1150 kar do" or tap the field to update it without clearing the rest of the deal.',
  },
  {
    number: '03.',
    title: 'Clear Human Voice Read-Back',
    description:
      'Hear the gross total, commission deduction, net payable, cash paid, and remaining Udhaar read back aloud in a natural human voice so both the agent and farmer can confirm hands-free.',
  },
  {
    number: '04.',
    title: 'Save, Share WhatsApp Patti & Track Udhaar',
    description:
      'Confirm to store the slip permanently in the Mandi ledger. Copy or send the formatted WhatsApp Patti immediately, mark pending Udhaar as settled later with one tap, or export the day’s records as CSV.',
  },
] as const;

const GLOSSARY_TERMS = [
  {
    term: 'Mandi',
    meaning: 'A wholesale agricultural market yard where farmers bring crops like onion, chilli, tomato, potato, paddy, and turmeric for auction and bulk trade.',
  },
  {
    term: 'Arhatiya (Commission Agent)',
    meaning: 'The licensed market intermediary who facilitates sales between farmers and wholesale buyers, calculates deductions, and issues settlement slips.',
  },
  {
    term: 'Patti (Settlement Slip)',
    meaning: 'The itemized receipt showing quantity, rate, gross value, Arhat commission, net amount payable, cash handed over, and any remaining balance.',
  },
  {
    term: 'Udhaar / Baaki (Pending Credit)',
    meaning: 'The unpaid balance left after deducting the cash paid at the counter from the net payable amount—tracked automatically until settled.',
  },
] as const;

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

export function AboutPage({ onBackToDesk }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-8 sm:space-y-10">
      {/* Intro Hero */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#b56422]">
              About VaniTally · Vernacular Voice Mandi Ledger
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#163a2e] sm:text-4xl text-balance">
              Hands-free voice bookkeeping built for Indian agricultural Mandis
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3d544b] sm:text-base">
              VaniTally turns everyday spoken wholesale trades into accurate digital bills and
              WhatsApp settlement slips (Pattis) in seconds. Instead of writing paper slips in noisy
              auction yards and tallying cash and credit by hand, commission agents and clerks can
              simply speak in their own language and confirm.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToDesk}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Open Ledger Desk</span>
          </button>
        </div>

        {/* Plain-language highlight strip */}
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#ece9e0] pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <Mic className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">8 Indian Languages</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                Understands mixed regional speech and native scripts across Hindi, Telugu, Kannada,
                Tamil, Malayalam, Gujarati, Marathi, and Indian English.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Volume2 className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">Natural Voice Confirmation</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                Reads back the final payable amount and Udhaar balance in a clear human voice so
                both sides can verify without staring at a screen.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#132a22]">Exact Math, Zero Guesswork</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6d65]">
                All rupee totals, commission percentages, and Udhaar balances are calculated
                deterministically and blocked from saving if a required number is missing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Exists: Simple Before vs After */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        <div className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#6f7f78]">The Everyday Challenge</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e]">
            Why traditional Mandi bookkeeping breaks down
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3d544b]">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b56422]" aria-hidden="true" />
              <span>Auction floors move fast—typing into complex accounting forms is impractical while weighing sacks.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b56422]" aria-hidden="true" />
              <span>Handwritten paper slips get smudged, lost, or cause disputes over commission percentages and cash advances.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b56422]" aria-hidden="true" />
              <span>Tracking pending Udhaar across dozens of farmers and buyers takes hours of manual recounting at night.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold text-[#163a2e]">How VaniTally Solves It</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e]">
            Built around how Mandi agents actually speak
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3d544b]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163a2e]" aria-hidden="true" />
              <span>Speak a complete deal in one breath—including regional words like bora, basta, kanda, eerulli, bhav, or dalali.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163a2e]" aria-hidden="true" />
              <span>Make quick voice fixes (like &ldquo;Rate 1150 kar do&rdquo;) without wiping out the rest of the entry.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163a2e]" aria-hidden="true" />
              <span>Generate a crisp WhatsApp Patti receipt instantly and keep running daily totals for Volume, Cash, Udhaar, and Commission.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4-Step Walkthrough */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#b56422]">Step-by-Step Guide</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold text-[#163a2e] sm:text-2xl">
            How a deal goes from voice to WhatsApp Patti
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t border-[#ece9e0] pt-4"
            >
              <h3 className="font-display text-base font-semibold text-[#163a2e]">
                <span className="mr-1.5 font-mono text-sm text-[#b56422]">{step.number}</span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475d54]">
                {step.description}
              </p>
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
              Supported Languages &amp; Sample Phrases
            </h2>
            <p className="mt-1 text-sm text-[#5a6d65]">
              Works with both Romanized speech (Hinglish, Tanglish, Tenglish) and native Indian scripts.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SPEECH_LANGUAGES.map((lang) => (
            <div
              key={lang.code}
              className="rounded-xl border border-[#ece9e0] bg-[#faf9f6] p-3.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#163a2e]">
                  {lang.label}
                </p>
                <span className="text-xs font-medium text-[#5a6d65]">
                  {lang.nativeLabel} · {lang.code}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#3d544b]">
                &ldquo;{LANGUAGE_EXAMPLES[lang.code]}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Plain-English Mandi Glossary */}
      <section className="rounded-2xl border border-[#e2dfd6] bg-white p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <FileText className="mt-1 h-5 w-5 shrink-0 text-[#163a2e]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-semibold text-[#163a2e] sm:text-2xl">
              Mandi Terms Made Simple
            </h2>
            <p className="mt-1 text-sm text-[#5a6d65]">
              New to Indian agricultural wholesale markets? Here is what the key words inside the app mean.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {GLOSSARY_TERMS.map((item) => (
            <div key={item.term} className="border-t border-[#ece9e0] pt-4">
              <dt className="text-sm font-bold text-[#132a22]">{item.term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#475d54]">
                {item.meaning}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#ece9e0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#475d54]">
            Ready to test it yourself? Try any 1-tap sample deal or speak into the Voice Desk.
          </p>
          <button
            type="button"
            onClick={onBackToDesk}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#163a2e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Ledger Desk</span>
          </button>
        </div>
      </section>
    </div>
  );
}
