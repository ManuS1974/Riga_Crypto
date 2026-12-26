import { Sun, Moon, Monitor, Minimize2, Home, BookOpen } from 'lucide-react';
import { SectionId } from '../types';

interface UtilityBarProps {
  activeSection: SectionId;
  isDark: boolean;
  isProjection: boolean;
  onToggleDark: () => void;
  onToggleProjection: () => void;
  onGoHome: () => void;
  onGoPoem: () => void;
  onGoAnalysis?: () => void;
}

const ANALYSIS_CHILDREN: SectionId[] = [
  'crt-lit',
  'structura',
  'titlul',
  'tema',
  'limbaj',
  'opozitii',
  'recurenta',
  'opinii',
];

export function UtilityBar({
  activeSection,
  isDark,
  isProjection,
  onToggleDark,
  onToggleProjection,
  onGoHome,
  onGoPoem,
  onGoAnalysis,
}: UtilityBarProps) {
  const isHome = activeSection === 'coperta';
  const isPoem = activeSection === 'text';
  const isAnalysisSub = ANALYSIS_CHILDREN.includes(activeSection);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--canvas)]/95 backdrop-blur-sm transition-colors">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 projection-container">
        {/* Left: pag pornire, Analiză breadcrumb (when inside sub-section), and Poezia button */}
        <div className="flex items-center gap-3 min-w-0">
          {!isHome ? (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 unified-text font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              aria-label="Înapoi la pag pornire"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>pag pornire</span>
            </button>
          ) : (
            <span className="unified-text font-semibold text-[var(--ink-muted)] whitespace-nowrap shrink-0">
              pag pornire
            </span>
          )}

          {isAnalysisSub && onGoAnalysis && (
            <>
              <span className="text-[var(--rule)]" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onGoAnalysis}
                className="unified-text font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Analiză
              </button>
            </>
          )}

          <span className="text-[var(--rule)]" aria-hidden="true">·</span>

          {!isPoem ? (
            <button
              type="button"
              onClick={onGoPoem}
              className="inline-flex items-center gap-1.5 unified-text font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              aria-label="Deschide secțiunea Poezia"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Poezia</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 unified-text font-semibold text-[var(--accent)] whitespace-nowrap shrink-0">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Poezia</span>
            </span>
          )}
        </div>

        {/* Right: Projection toggle + symbol-only Light/Dark toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleProjection}
            aria-pressed={isProjection}
            aria-label={isProjection ? 'Dezactivează modul proiecție' : 'Activează modul proiecție pentru ecran mare'}
            title={isProjection ? 'Ieșire din modul proiecție' : 'Mod proiecție pe ecran (vizibilitate la distanță)'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              isProjection
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#fdfbf7] dark:text-[#141619]'
                : 'border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            {isProjection ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Monitor className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {/* Theme toggle: icon-only */}
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
            title={isDark ? 'Mod luminos' : 'Mod nocturn'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
