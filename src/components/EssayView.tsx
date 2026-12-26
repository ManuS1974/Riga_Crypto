import { ESEU_STATEMENT, ESEU_STRUCTURE_SECTIONS, FOOTER_PLATES } from '../data/studyData';
import { SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface EssayViewProps {
  onGoHome: () => void;
  onNavigate: (section: SectionId) => void;
}

export function EssayView({ onGoHome, onNavigate }: EssayViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            Eseul structurat
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            Particularități ale textului poetic studiat
          </p>
        </header>

        <HairlineOrnament />

        <section
          aria-label="Cerința eseului structurat"
          className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/75 px-6 py-6 sm:px-8 sm:py-7 space-y-4"
        >
          <div className="editorial-prose text-[var(--ink)]">
            <p>{ESEU_STATEMENT.intro}</p>
          </div>

          <ul className="space-y-2 pl-1 sm:pl-3 unified-text text-justify text-[var(--ink)]">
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
            <h2 className="unified-text font-bold text-[var(--accent)] mb-1">
              {ESEU_STATEMENT.noteTitle}
            </h2>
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
        </section>

        <HairlineOrnament />

        <section className="space-y-7">
          <div className="text-center">
            <h2 className="unified-text font-bold text-[var(--accent)]">
              Structura aplicată operei „Riga Crypto și lapona Enigel”
            </h2>
          </div>

          {ESEU_STRUCTURE_SECTIONS.map((sec) => (
            <div
              key={sec.part}
              className="border-t border-[var(--rule)] pt-5 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3 className="unified-text font-bold text-[var(--ink)]">
                    {sec.part}
                  </h3>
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
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.geometry, FOOTER_PLATES.salon]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}
