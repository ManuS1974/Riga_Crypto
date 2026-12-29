import {
  CONCEPTIA_POEZIE_CONTENT,
  FOOTER_PLATES,
  LITERARY_CONCEPTS,
  OPOZITII_SIMETRII_CONTENT,
  RECURENTA_CONTENT,
} from '../data/studyData';
import { NavTarget, SectionId } from '../types';
import { PageBanner } from './PageBanner';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { renderWithRedStanzas, useJumpHighlight } from './HighlightHelpers';

interface NewStudyViewProps {
  onNavigate: (section: SectionId) => void;
  navTarget: NavTarget | null;
}

export function OpozitiiSimetriiView({ onNavigate, navTarget }: NewStudyViewProps) {
  useJumpHighlight(navTarget, 'opozitii');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="opozitii" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {OPOZITII_SIMETRII_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {OPOZITII_SIMETRII_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{OPOZITII_SIMETRII_CONTENT.intro}</p>
        </div>

        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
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
                  {renderWithRedStanzas(item.quote)}
                </p>
                <div className="mt-1 editorial-prose text-[var(--ink)]">
                  <p>{renderWithRedStanzas(item.explanation)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-9 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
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
                  {renderWithRedStanzas(item.quote)}
                </p>
                <div className="mt-1 editorial-prose text-[var(--ink)]">
                  <p>{renderWithRedStanzas(item.explanation)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.dual, FOOTER_PLATES.tema]} />
      </article>
    </main>
  );
}

export function RecurentaView({ onNavigate, navTarget }: NewStudyViewProps) {
  useJumpHighlight(navTarget, 'recurenta');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="recurenta" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {RECURENTA_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {RECURENTA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{RECURENTA_CONTENT.intro}</p>
        </div>

        <div className="mt-7 space-y-3.5">
          {RECURENTA_CONTENT.items.map((item, idx) => (
            <section
              key={idx}
              className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="unified-text font-bold text-[var(--accent)]">
                  {item.element}
                </h2>
                <span className="unified-text font-semibold text-[var(--ink-muted)] tabular-nums">
                  {renderWithRedStanzas(item.occurrences)}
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

        <SectionFooter plates={[FOOTER_PLATES.seals, FOOTER_PLATES.solar]} />
      </article>
    </main>
  );
}

export function ConceptiaPoezieView({ onNavigate, navTarget }: NewStudyViewProps) {
  useJumpHighlight(navTarget, 'conceptia');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="conceptia" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {CONCEPTIA_POEZIE_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {CONCEPTIA_POEZIE_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{CONCEPTIA_POEZIE_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {CONCEPTIA_POEZIE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Etapele creației lui Ion Barbu — years & representative poems */}
        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
            Etapele creației poetice (după Tudor Vianu)
          </h2>
          <div className="space-y-3.5">
            {CONCEPTIA_POEZIE_CONTENT.stages.map((st) => (
              <div
                key={st.name}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="unified-text font-bold text-[var(--accent)]">
                    {st.name}
                  </h3>
                  <span className="unified-text font-semibold text-[var(--accent-secondary)] tabular-nums">
                    {st.years}
                  </span>
                </div>
                <p className="unified-text text-justify-ro text-[var(--ink)]">
                  {st.description}
                </p>
                <p className="unified-text italic text-justify-ro text-[var(--ink-muted)]">
                  <strong className="not-italic font-semibold text-[var(--ink)]">Poezii reprezentative:</strong>{' '}
                  {st.poems}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
            Declarații și formulări definitorii
          </h2>
          {CONCEPTIA_POEZIE_CONTENT.declarations.map((decl, idx) => (
            <div key={idx} className="border-y border-[var(--rule)] py-3 px-4">
              <blockquote className="unified-text italic text-justify-ro text-[var(--ink)]">
                {decl.quote}
              </blockquote>
              <p className="mt-1 unified-text text-justify-ro text-[var(--ink-muted)]">
                {decl.context}
              </p>
            </div>
          ))}
        </section>

        {/* Principle cards kept at the bottom, justified cleanly with Romanian soft hyphenation */}
        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
            Principii estetice fundamentale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONCEPTIA_POEZIE_CONTENT.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 p-4.5"
              >
                <h3 className="unified-text font-semibold text-[var(--accent-secondary)] mb-1.5">
                  {pillar.heading}
                </h3>
                <p className="unified-text text-justify-ro leading-relaxed text-[var(--ink)]">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.prism, FOOTER_PLATES.geometry]} />
      </article>
    </main>
  );
}

export function ConcepteLiterareView({ onNavigate, navTarget }: NewStudyViewProps) {
  useJumpHighlight(navTarget, 'concepte');

  const sorted = [...LITERARY_CONCEPTS].sort((a, b) =>
    new Intl.Collator('ro', { sensitivity: 'base' }).compare(a.term, b.term)
  );

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="concepte" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            Concepte literare
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            Noțiuni fundamentale de teorie literară aplicate operei
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>
              Cheile teoriei literare luminează arhitectura discretă a poemului, ajutând privirea să treacă de la frumusețea imediată a versului la înțelesurile sale adânci.
            </p>
          </div>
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
                    <p className="unified-text italic text-justify-ro text-[var(--accent-secondary)]">
                      Aplicare: {item.application}
                    </p>
                  </div>
                ))}
              </dl>
            ));
          })()}
        </div>

        <SectionFooter plates={[FOOTER_PLATES.salon, FOOTER_PLATES.forest]} />
      </article>
    </main>
  );
}
