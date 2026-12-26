import { useMemo, useState } from 'react';
import { DICTIONARY_ENTRIES, FOOTER_PLATES } from '../data/studyData';
import { DictionaryCategory, SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface DictionaryViewProps {
  onGoHome: () => void;
  onNavigate: (section: SectionId) => void;
}

const FILTER_OPTIONS: DictionaryCategory[] = [
  'arhaisme și regionalisme',
  'elemente din natură',
  'cuv. cu sens figurat',
];

export function DictionaryView({ onGoHome, onNavigate }: DictionaryViewProps) {
  const [category, setCategory] = useState<DictionaryCategory>('arhaisme și regionalisme');

  const entriesInCategory = useMemo(() => {
    const collator = new Intl.Collator('ro', { sensitivity: 'base' });
    return DICTIONARY_ENTRIES.filter((entry) => entry.category === category).sort((a, b) =>
      collator.compare(a.term, b.term)
    );
  }, [category]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            Dicționar
          </h1>
          <p className="mt-2 mx-auto max-w-2xl unified-text italic text-[var(--ink-muted)]">
            Arhaisme, regionalisme, elemente din natură și cuvinte folosite cu sens figurat în baladă
          </p>
        </header>

        <HairlineOrnament />

        <div
          role="tablist"
          aria-label="Categorii din dicționar"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = category === opt;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(opt)}
                className={`unified-text rounded-md px-4 py-2 font-medium lowercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? 'bg-[var(--accent)] text-[#fdfbf7] dark:text-[#141619]'
                    : 'border border-[var(--rule)] bg-[var(--surface)]/70 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-center unified-text text-[var(--ink-muted)] tabular-nums">
          {entriesInCategory.length} termeni în categoria selectată
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 items-start">
          {(() => {
            const midpoint = Math.ceil(entriesInCategory.length / 2);
            const columns = [
              entriesInCategory.slice(0, midpoint),
              entriesInCategory.slice(midpoint),
            ];
            return columns.map((col, colIdx) => (
              <dl key={colIdx} className="flex flex-col gap-5">
                {col.map((entry) => (
                  <div
                    key={entry.term}
                    className="border-t border-[var(--rule)] pt-4 flex flex-col gap-1"
                  >
                    <dt className="unified-text font-bold text-[var(--accent)]">
                      {entry.term}
                    </dt>
                    <dd className="editorial-prose text-[var(--ink)]">
                      <p>{entry.definition}</p>
                    </dd>
                    {entry.context && (
                      <p className="unified-text italic text-[var(--accent-secondary)]">
                        {entry.context}
                      </p>
                    )}
                  </div>
                ))}
              </dl>
            ));
          })()}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.dual, FOOTER_PLATES.salon]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}
