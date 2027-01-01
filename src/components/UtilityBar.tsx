import { useState } from 'react';
import { BookOpen, Sun, Moon, Monitor } from 'lucide-react';
import { SectionId } from '../types';
import { GlobalSearchBar } from './GlobalSearchBar';

interface UtilityBarProps {
  activeSection: SectionId;
  isInsideGame?: boolean;
  isDark: boolean;
  isProjection: boolean;
  onToggleDark: () => void;
  onToggleProjection: () => void;
  onNavigate: (section: SectionId) => void;
  onRequestJoacaHome?: () => void;
}

export function UtilityBar({
  activeSection,
  isInsideGame = false,
  isDark,
  isProjection,
  onToggleDark,
  onToggleProjection,
  onNavigate,
  onRequestJoacaHome,
}: UtilityBarProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const isTeste = activeSection === 'teste';
  const isJoaca = activeSection === 'joaca';
  const isDictionar = activeSection === 'dictionar';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--canvas)]/95 backdrop-blur-sm transition-colors">
      <div
        className={`relative mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3 sm:px-5 projection-container ${
          isJoaca ? 'min-h-12 sm:min-h-20 py-1.5 sm:py-2' : 'h-13'
        }`}
      >
        <div
          className={
            isJoaca
              ? 'flex items-center gap-2 shrink-0 sm:flex-1 sm:min-w-0'
              : 'flex items-center gap-2 flex-1 min-w-0'
          }
        >
          {isJoaca ? (
            <>
              {isInsideGame && onRequestJoacaHome && (
                <button
                  type="button"
                  onClick={onRequestJoacaHome}
                  className="inline-flex items-center justify-center rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-1 text-[0.84rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Joacă
                </button>
              )}
              <p className="hidden sm:block sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:pointer-events-none font-display italic font-bold sm:text-4xl md:text-[2.45rem] leading-tight text-[var(--accent)] tracking-wide whitespace-nowrap">
                Mă joc, deci învăț!
              </p>
            </>
          ) : isTeste ? (
            <div aria-hidden="true" />
          ) : (
            <>
              <GlobalSearchBar
                onNavigate={onNavigate}
                compact
                onExpandedChange={setSearchExpanded}
              />
              <button
                type="button"
                onClick={() => onNavigate('dictionar')}
                aria-current={isDictionar ? 'page' : undefined}
                title="Dicționar"
                className={`${
                  searchExpanded ? 'hidden sm:inline-flex' : 'inline-flex'
                } h-8 items-center gap-1.5 rounded-md border px-3 text-[0.84rem] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isDictionar
                    ? 'border-[#7a2e28] bg-[#f4e2e0] text-[#111111] ring-1 ring-[#7a2e28]/30'
                    : 'border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0 text-[#7a2e28]" aria-hidden="true" />
                <span>Dicționar</span>
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleProjection}
            aria-pressed={isProjection}
            aria-label={isProjection ? 'Revino la dimensiunea inițială' : 'Activează modul proiecție pentru ecran mare'}
            title={isProjection ? 'Revino la dimensiunea inițială' : 'Mod proiecție pe ecran'}
            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-xs font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              isProjection
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#fdfbf7] dark:text-[#141619]'
                : 'border-[var(--rule)] bg-[#fdfbf7] text-[#111111] hover:border-[var(--accent)]'
            }`}
          >
            {isProjection ? (
              <span className="tracking-wide leading-none">Esc</span>
            ) : (
              <Monitor className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={onToggleDark}
            aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
            title={isDark ? 'Mod luminos' : 'Mod nocturn'}
            className="relative inline-flex h-8 w-14 items-center rounded-full border border-[var(--rule)] bg-[var(--surface)] px-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Sun className="w-3.5 h-3.5 text-[#8c661c] ml-0.5 shrink-0" aria-hidden="true" />
            <Moon className="w-3.5 h-3.5 text-[var(--ink-muted)] ml-auto mr-0.5 shrink-0" aria-hidden="true" />
            <span
              className={`absolute top-0.5 h-6.5 w-6.5 rounded-full border border-[var(--rule)] bg-[#fdfbf7] shadow-sm transition-transform duration-200 flex items-center justify-center ${
                isDark ? 'translate-x-6' : 'translate-x-0'
              }`}
              aria-hidden="true"
            >
              {isDark ? (
                <Moon className="w-3.5 h-3.5 text-[#1f2937]" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-[#b45309]" />
              )}
            </span>
          </button>
        </div>
      </div>

      {isJoaca && (
        <div className="sm:hidden pb-2 px-3 text-center">
          <p className="font-display italic font-bold text-[1.65rem] leading-tight text-[var(--accent)] tracking-wide">
            Mă joc, deci învăț!
          </p>
        </div>
      )}
    </header>
  );
}
