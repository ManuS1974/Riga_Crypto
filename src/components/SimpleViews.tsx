import { FOOTER_PLATES, INCHEIERE_CONTENT, INTRODUCERE_CONTENT } from '../data/studyData';
import { SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface SimpleViewProps {
  onGoHome: () => void;
  onNavigate: (section: SectionId) => void;
}

export function IntroducereView({ onGoHome, onNavigate }: SimpleViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {INTRODUCERE_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {INTRODUCERE_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {INTRODUCERE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <section className="mt-8 border-t border-[var(--rule)] pt-6">
          <h2 className="unified-text font-bold text-[var(--accent)] mb-3">
            Repere cronologice esențiale
          </h2>
          <dl className="divide-y divide-[var(--rule)]">
            {INTRODUCERE_CONTENT.timeline.map((item) => (
              <div
                key={item.year}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-2.5"
              >
                <dt className="unified-text font-semibold text-[var(--accent)] sm:w-16 shrink-0 tabular-nums">
                  {item.year}
                </dt>
                <dd className="unified-text text-[var(--ink)] flex-1 text-justify">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.solar, FOOTER_PLATES.salon]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}

export function IncheiereView({ onGoHome, onNavigate }: SimpleViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {INCHEIERE_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {INCHEIERE_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {INCHEIERE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.geometry, FOOTER_PLATES.dual]}
          isLong={false}
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}
