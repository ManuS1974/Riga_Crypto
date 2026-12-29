import {
  ESEU_STATEMENT,
  ESEU_STRUCTURE_SECTIONS,
  FOOTER_PLATES,
  INCHEIERE_CONTENT,
  INTRODUCERE_CONTENT,
} from '../data/studyData';
import { NavTarget, SectionId } from '../types';
import { PageBanner } from './PageBanner';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { renderWithRedStanzas, useJumpHighlight } from './HighlightHelpers';

interface SimpleViewProps {
  onNavigate: (section: SectionId) => void;
  navTarget: NavTarget | null;
}

export function IntroducereView({ onNavigate, navTarget }: SimpleViewProps) {
  useJumpHighlight(navTarget, 'introducere');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="introducere" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {INTRODUCERE_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {INTRODUCERE_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{INTRODUCERE_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {INTRODUCERE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <section className="mt-8 border-t border-[var(--rule)] pt-6">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] mb-3">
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
                <dd className="unified-text text-[var(--ink)] flex-1 text-justify-ro">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.solar, FOOTER_PLATES.salon]} />
      </article>
    </main>
  );
}

export function IncheiereView({ onNavigate, navTarget }: SimpleViewProps) {
  useJumpHighlight(navTarget, 'incheiere');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="incheiere" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {INCHEIERE_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {INCHEIERE_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{INCHEIERE_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {INCHEIERE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <HairlineOrnament />

        {/* Eseul structurat moved here as final subtitle/section */}
        <section id="eseu-structurat" className="space-y-6">
          <header className="text-center">
            <h2 className="section-artistic-title text-2xl sm:text-3xl text-[var(--accent)]">
              Eseul structurat
            </h2>
            <p className="mt-1 unified-text italic text-[var(--ink-muted)]">
              Particularități ale textului poetic studiat
            </p>
          </header>

          <div
            aria-label="Cerința eseului structurat"
            className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/75 px-5 py-5 sm:px-7 sm:py-6 space-y-4"
          >
            <div className="editorial-prose text-[var(--ink)]">
              <p>{ESEU_STATEMENT.intro}</p>
            </div>

            <ul className="space-y-2 pl-1 sm:pl-3 unified-text text-justify-ro text-[var(--ink)]">
              {ESEU_STATEMENT.bullets.map((bullet, idx) => (
                <li key={idx}>
                  {bullet.text}{' '}
                  <strong className="text-[var(--accent-secondary)] font-semibold whitespace-nowrap">
                    {bullet.points}
                  </strong>
                  {idx === ESEU_STATEMENT.bullets.length - 1 ? '.' : ';'}
                </li>
              ))}
            </ul>

            <div className="border-t border-[var(--rule)] pt-4">
              <h3 className="unified-text font-bold text-[var(--accent)] mb-1">
                {ESEU_STATEMENT.noteTitle}
              </h3>
              <div className="editorial-prose text-[var(--ink)]">
                <p>
                  {ESEU_STATEMENT.noteSegments.map((seg, i) =>
                    seg.isPoint ? (
                      <strong key={i} className="text-[var(--accent-secondary)] font-semibold">
                        {seg.text}
                      </strong>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    )
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-2">
            <h3 className="section-artistic-title text-xl sm:text-2xl text-[var(--accent)] text-center">
              Structura aplicată operei „Riga Crypto și lapona Enigel”
            </h3>

            {ESEU_STRUCTURE_SECTIONS.map((sec) => (
              <div
                key={sec.part}
                className="border-t border-[var(--rule)] pt-5 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h4 className="unified-text font-bold text-[var(--ink)]">
                      {sec.part}
                    </h4>
                    {sec.pointsBadge && (
                      <strong className="unified-text font-semibold text-[var(--accent-secondary)]">
                        ({sec.pointsBadge})
                      </strong>
                    )}
                  </div>
                  <span className="unified-text italic text-[var(--ink-muted)]">
                    {sec.pointsLabel}
                  </span>
                </div>
                <div className="editorial-prose text-[var(--ink)]">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{renderWithRedStanzas(p)}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.geometry, FOOTER_PLATES.dual]} />
      </article>
    </main>
  );
}
