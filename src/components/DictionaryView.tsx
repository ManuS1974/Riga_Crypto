import { useMemo, useState } from 'react';
import { DICTIONARY_ENTRIES, FOOTER_PLATES } from '../data/studyData';
import { DictionaryCategory, NavTarget, SectionId } from '../types';
import { PageBanner } from './PageBanner';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { renderWithRedStanzas } from './HighlightHelpers';

interface DictionaryViewProps {
  onNavigate: (section: SectionId, target?: Omit<NavTarget, 'key'>) => void;
  activeCategory?: DictionaryCategory;
  onCategoryChange?: (category: DictionaryCategory) => void;
}

const FILTER_OPTIONS: DictionaryCategory[] = [
  'arhaisme și regionalisme',
  'elemente din natură',
  'cuv. cu sens figurat',
  'neologisme',
];

export function DictionaryView({
  onNavigate,
  activeCategory,
  onCategoryChange,
}: DictionaryViewProps) {
  const [localCategory, setLocalCategory] = useState<DictionaryCategory>(
    'arhaisme și regionalisme'
  );
  const category = activeCategory ?? localCategory;
  const setCategory = (next: DictionaryCategory) => {
    setLocalCategory(next);
    onCategoryChange?.(next);
  };

  const entriesInCategory = useMemo(() => {
    const collator = new Intl.Collator('ro', { sensitivity: 'base' });
    return DICTIONARY_ENTRIES.filter((entry) => entry.category === category).sort((a, b) =>
      collator.compare(a.term, b.term)
    );
  }, [category]);

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="dictionar" onSelectSection={(id) => onNavigate(id)} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            Glosarul operei
          </h1>
          <div className="mt-2 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>
              Glosarul reunește arhaismele, regionalismele, elementele din natură, sensurile figurate și neologismele necesare înțelegerii poeziei și a comentariului critic; selectarea oricărui termen conduce direct la versul sau pasajul în care acesta este valorificat.
            </p>
          </div>
        </header>

        <HairlineOrnament />

        <div
          role="tablist"
          aria-label="Categorii din dicționar"
          className="flex flex-wrap items-center justify-center gap-2"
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
                className={`rounded-md border px-3 py-1.5 text-[0.84rem] font-bold lowercase text-center transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? 'border-[#7a2e28] bg-[#f4e2e0] text-[#111111] ring-1 ring-[#7a2e28]/30'
                    : 'border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 items-start">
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
                    <dt>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(entry.linkTarget.section, entry.linkTarget)
                        }
                        title={`Deschide locul unde apare „${entry.term}”`}
                        className="unified-text font-bold text-[var(--accent)] underline decoration-[var(--accent)]/45 underline-offset-4 hover:decoration-[var(--accent)] hover:text-[var(--poem-red)] transition-colors cursor-pointer text-left"
                      >
                        {entry.term}
                      </button>
                    </dt>
                    <dd className="editorial-prose text-[var(--ink)]">
                      <p>{renderWithRedStanzas(entry.definition)}</p>
                    </dd>
                    {entry.context && (
                      <p className="unified-text italic text-[var(--accent-secondary)] text-justify-ro">
                        {renderWithRedStanzas(entry.context)}
                      </p>
                    )}
                  </div>
                ))}
              </dl>
            ));
          })()}
        </div>

        <SectionFooter plates={[FOOTER_PLATES.dual, FOOTER_PLATES.salon]} />
      </article>
    </main>
  );
}
