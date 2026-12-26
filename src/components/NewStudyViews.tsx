import {
  CONCEPTIA_POEZIE_CONTENT,
  FOOTER_PLATES,
  LITERARY_CONCEPTS,
  OPOZITII_SIMETRII_CONTENT,
  RECURENTA_CONTENT,
} from '../data/studyData';
import { SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface NewStudyViewProps {
  onGoHome: () => void;
  onGoAnalysis?: () => void;
  onNavigate: (section: SectionId) => void;
}

export function OpozitiiSimetriiView({ onGoHome, onGoAnalysis, onNavigate }: NewStudyViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {OPOZITII_SIMETRII_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {OPOZITII_SIMETRII_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{OPOZITII_SIMETRII_CONTENT.intro}</p>
        </div>

        <section className="mt-8 space-y-4">
          <h2 className="unified-text font-bold text-[var(--accent)] border-b border-[var(--rule)] pb-2">
            Relații de opoziție
          </h2>
          <div className="space-y-3.5">
            {OPOZITII_SIMETRII_CONTENT.oppositions.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
              >
                <h3 className="unified-text font-semibold text-[var(--ink)]">
                  {item.pair}
                </h3>
                <p className="mt-1 unified-text italic text-[var(--accent-secondary)]">
                  {item.quote}
                </p>
                <div className="mt-1 editorial-prose text-[var(--ink)]">
                  <p>{item.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="unified-text font-bold text-[var(--accent)] border-b border-[var(--rule)] pb-2">
            Relații de simetrie și ecou
          </h2>
          <div className="space-y-3.5">
            {OPOZITII_SIMETRII_CONTENT.symmetries.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
              >
                <h3 className="unified-text font-semibold text-[var(--ink)]">
                  {item.label}
                </h3>
                <p className="mt-1 unified-text italic text-[var(--accent-secondary)]">
                  {item.quote}
                </p>
                <div className="mt-1 editorial-prose text-[var(--ink)]">
                  <p>{item.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.dual, FOOTER_PLATES.tema]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function RecurentaView({ onGoHome, onGoAnalysis, onNavigate }: NewStudyViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {RECURENTA_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {RECURENTA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{RECURENTA_CONTENT.intro}</p>
        </div>

        <div className="mt-8 space-y-4">
          {RECURENTA_CONTENT.items.map((item, idx) => (
            <section
              key={idx}
              className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="unified-text font-bold text-[var(--accent)]">
                  {item.element}
                </h2>
                <span className="unified-text text-[var(--ink-muted)] tabular-nums">
                  {item.occurrences}
                </span>
              </div>
              <p className="mt-1 unified-text italic font-medium text-[var(--accent-secondary)]">
                Rol: {item.role}
              </p>
              <div className="mt-1 editorial-prose text-[var(--ink)]">
                <p>{item.meaning}</p>
              </div>
            </section>
          ))}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.seals, FOOTER_PLATES.solar]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function ConceptiaPoezieView({ onGoHome, onNavigate }: NewStudyViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {CONCEPTIA_POEZIE_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {CONCEPTIA_POEZIE_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {CONCEPTIA_POEZIE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <section className="mt-8 space-y-4">
          <h2 className="unified-text font-bold text-[var(--accent)] border-b border-[var(--rule)] pb-2">
            Declarații și formulări definitorii
          </h2>
          {CONCEPTIA_POEZIE_CONTENT.declarations.map((decl, idx) => (
            <div key={idx} className="border-y border-[var(--rule)] py-3.5 px-4">
              <blockquote className="unified-text italic text-[var(--ink)]">
                {decl.quote}
              </blockquote>
              <p className="mt-1 unified-text text-[var(--ink-muted)]">
                {decl.context}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="unified-text font-bold text-[var(--accent)] border-b border-[var(--rule)] pb-2">
            Principii estetice fundamentale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONCEPTIA_POEZIE_CONTENT.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 p-5"
              >
                <h3 className="unified-text font-semibold text-[var(--accent-secondary)] mb-1">
                  {pillar.heading}
                </h3>
                <div className="editorial-prose text-[var(--ink)]">
                  <p>{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.prism, FOOTER_PLATES.geometry]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}

export function ConcepteLiterareView({ onGoHome, onNavigate }: NewStudyViewProps) {
  const sorted = [...LITERARY_CONCEPTS].sort((a, b) =>
    new Intl.Collator('ro', { sensitivity: 'base' }).compare(a.term, b.term)
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            Concepte literare
          </h1>
          <p className="mt-2 mx-auto max-w-2xl unified-text italic text-[var(--ink-muted)]">
            Noțiuni fundamentale de teorie literară explicate și aplicate operei „Riga Crypto și lapona Enigel”
          </p>
        </header>

        <HairlineOrnament />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 items-start">
          {(() => {
            const midpoint = Math.ceil(sorted.length / 2);
            const columns = [sorted.slice(0, midpoint), sorted.slice(midpoint)];
            return columns.map((col, colIdx) => (
              <dl key={colIdx} className="flex flex-col gap-5">
                {col.map((item) => (
                  <div key={item.term} className="border-t border-[var(--rule)] pt-4 space-y-1">
                    <dt className="unified-text font-bold text-[var(--accent)]">
                      {item.term}
                    </dt>
                    <dd className="editorial-prose text-[var(--ink)]">
                      <p>{item.definition}</p>
                    </dd>
                    <p className="unified-text italic text-[var(--accent-secondary)]">
                      Aplicare: {item.application}
                    </p>
                  </div>
                ))}
              </dl>
            ));
          })()}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.salon, FOOTER_PLATES.forest]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}
