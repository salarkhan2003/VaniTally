import { ArrowLeft, RotateCcw } from 'lucide-react';
import type { UiCopy } from '../utils/i18n.ts';
import type { ActivePage } from './MobileBottomNav.tsx';

interface TopBarProps {
  activePage: ActivePage;
  t: UiCopy;
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
  onResetDemo: () => void;
  isResetting: boolean;
}

export function TopBar({
  activePage,
  t,
  onNavigatePage,
  onResetDemo,
  isResetting,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e2dfd6] bg-[#f6f5f0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-13 md:h-14 max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigatePage('desk', 'top')}
          className="font-display text-xl font-bold tracking-tight text-[#163a2e] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a2e]"
        >
          VaniTally
        </button>

        {/* Zone 2: Navigation Links (Desktop 5 links; Mobile concise Desk / About toggle) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#3d544b] overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => onNavigatePage('desk', 'voice-desk')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#163a2e] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t.navVoiceDesk}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('desk', 'deal-inspector')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#163a2e] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t.navActiveDeal}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('desk', 'whatsapp-patti')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#163a2e] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t.navWhatsAppPatti}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('desk', 'mandi-ledger')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#163a2e] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t.navMandiLedger}
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#163a2e] hover:underline underline-offset-4 transition-colors cursor-pointer ${
              activePage === 'about'
                ? 'font-semibold text-[#163a2e] underline underline-offset-4'
                : ''
            }`}
          >
            {t.navAbout}
          </button>
        </nav>

        <nav
          aria-label="Mobile page switcher"
          className="flex md:hidden items-center gap-4 text-sm font-medium text-[#3d544b]"
        >
          <button
            type="button"
            onClick={() => onNavigatePage(activePage === 'about' ? 'desk' : 'about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className="min-h-[44px] px-1 whitespace-nowrap shrink-0 font-semibold text-[#163a2e] underline-offset-4 hover:underline cursor-pointer"
          >
            {activePage === 'about' ? t.navLedgerDesk : t.navAbout}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {activePage === 'about' ? (
            <button
              type="button"
              onClick={() => onNavigatePage('desk', 'top')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#163a2e] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1f4e3e] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.openDesk}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetDemo}
              disabled={isResetting}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#d6d2c7] bg-white px-3 sm:px-3.5 py-2 text-xs font-semibold text-[#163a2e] hover:bg-[#efede6] active:scale-[0.98] disabled:opacity-50 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2e]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isResetting ? t.resetting : t.resetDemo}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
