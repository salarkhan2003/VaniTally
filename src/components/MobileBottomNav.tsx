import { BookOpen, FileText, Info, Mic } from 'lucide-react';
import type { UiCopy } from '../utils/i18n.ts';

export type ActivePage = 'desk' | 'about';
export type MobileTabId = 'voice' | 'patti' | 'ledger' | 'about';

interface MobileBottomNavProps {
  activePage: ActivePage;
  activeTab: MobileTabId;
  t: UiCopy;
  onSelectTab: (tab: MobileTabId) => void;
}

export function MobileBottomNav({
  activePage,
  activeTab,
  t,
  onSelectTab,
}: MobileBottomNavProps) {
  const tabs: ReadonlyArray<{
    id: MobileTabId;
    label: string;
    Icon: typeof Mic;
  }> = [
    { id: 'voice', label: t.mobileTabVoice, Icon: Mic },
    { id: 'patti', label: t.mobileTabPatti, Icon: FileText },
    { id: 'ledger', label: t.mobileTabLedger, Icon: BookOpen },
    { id: 'about', label: t.mobileTabAbout, Icon: Info },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#e2dfd6] bg-[#f6f5f0]/95 backdrop-blur-md md:hidden pb-safe"
    >
      <div className="mx-auto grid h-14 max-w-lg grid-cols-4 items-center px-2">
        {tabs.map(({ id, label, Icon }) => {
          const isCurrent =
            activePage === 'about' ? id === 'about' : activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163a2e] ${
                isCurrent
                  ? 'text-[#163a2e] font-semibold'
                  : 'text-[#5a6d65] hover:text-[#163a2e]'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${isCurrent ? 'stroke-[2.3]' : 'stroke-[1.9]'}`}
                aria-hidden="true"
              />
              <span className="max-w-full truncate text-[11px] leading-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
