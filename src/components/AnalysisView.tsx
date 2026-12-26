import { ChevronRight } from 'lucide-react';
import { SectionId } from '../types';
import {
  CRT_LITERAR_CONTENT,
  FOOTER_PLATES,
  LIMBAJ_CONTENT,
  OPINII_CRITICE,
  SPECIA_CONTENT,
  STRUCTURA_CONTENT,
  TEMA_CONTENT,
  TITLUL_CONTENT,
} from '../data/studyData';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface AnalysisHubProps {
  onSelectSubSection: (id: SectionId) => void;
  onGoHome: () => void;
}

const LEFT_SUBS: Array<{ id: SectionId; label: string }> = [
  { id: 'crt-lit', label: 'Crt. lit.' },
  { id: 'structura', label: 'Structura' },
  { id: 'titlul', label: 'Titlul' },
  { id: 'tema', label: 'Tema lit.' },
];

const RIGHT_SUBS: Array<{ id: SectionId; label: string }> = [
  { id: 'limbaj', label: 'Limbaj artistic' },
  { id: 'opozitii', label: 'Relații de opoziție/simetrie' },
  { id: 'recurenta', label: 'Elemente de recurență' },
  { id: 'opinii', label: 'Opinii critice' },
];

export function AnalysisHubView({ onSelectSubSection, onGoHome }: AnalysisHubProps) {
  const renderBtn = (item: { id: SectionId; label: string }) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onSelectSubSection(item.id)}
      className="group relative w-full flex items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] px-11 py-4 text-center transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <span className="unified-text font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
        {item.label}
      </span>
      <ChevronRight
        className="w-5 h-5 shrink-0 absolute right-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
        aria-hidden="true"
      />
    </button>
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <section className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onSelectSubSection} />
        </div>

        <header className="text-center">
          <h1 className="unified-text text-2xl sm:text-3xl font-bold text-[var(--ink)] projection-scale-title">
            Analiză
          </h1>
          <p className="mt-2 mx-auto max-w-2xl unified-text italic text-[var(--ink-muted)]">
            Selectați direcția de cercetare dorită din secțiunile subordonate.
          </p>
        </header>

        <HairlineOrnament />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="flex flex-col gap-4">{LEFT_SUBS.map(renderBtn)}</div>
          <div className="flex flex-col gap-4">{RIGHT_SUBS.map(renderBtn)}</div>
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.dual, FOOTER_PLATES.tema]}
          isLong={false}
          onGoHome={onGoHome}
        />
      </section>
    </main>
  );
}

interface SubViewProps {
  onGoHome: () => void;
  onGoAnalysis: () => void;
  onNavigate: (id: SectionId) => void;
}

export function CrtLiterarView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {CRT_LITERAR_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {CRT_LITERAR_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <section className="space-y-3">
          <h2 className="unified-text font-bold text-[var(--accent)]">
            Date generale despre modernism
          </h2>
          <div className="editorial-prose text-[var(--ink)]">
            {CRT_LITERAR_CONTENT.generalOverview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <HairlineOrnament />

        <section className="space-y-8">
          <h2 className="unified-text font-bold text-[var(--accent)]">
            Argumentarea modernismului în text
          </h2>

          {CRT_LITERAR_CONTENT.arguments.map((arg) => (
            <div key={arg.number} className="space-y-3 pt-4 border-t border-[var(--rule)] first:border-t-0 first:pt-0">
              <h3 className="unified-text font-semibold text-[var(--ink)]">
                {arg.number}. {arg.heading}
              </h3>
              <div className="editorial-prose text-[var(--ink)]">
                <p>{arg.explanation}</p>
              </div>
              <div className="space-y-3 pt-2">
                {arg.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
                  >
                    <div className="unified-text font-semibold text-[var(--accent-secondary)]">
                      {ex.label}
                    </div>
                    <p className="mt-1 unified-text italic text-[var(--ink)]">
                      {ex.quote}
                    </p>
                    <div className="mt-1 editorial-prose text-[var(--ink-muted)]">
                      <p>{ex.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.aurora, FOOTER_PLATES.salon]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function StructuraView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {STRUCTURA_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {STRUCTURA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{STRUCTURA_CONTENT.intro}</p>
        </div>

        <div className="mt-8 space-y-6">
          {STRUCTURA_CONTENT.sequences.map((seq) => (
            <section
              key={seq.roman}
              className="border-t border-[var(--rule)] pt-6 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-2">
                <h2 className="unified-text font-bold text-[var(--accent)]">
                  {seq.roman}
                </h2>
                <span aria-hidden="true" className="text-[var(--rule)]">·</span>
                <span className="unified-text text-[var(--ink-muted)] tabular-nums">
                  {seq.stanzas}
                </span>
                <span aria-hidden="true" className="text-[var(--rule)]">·</span>
                <span className="unified-text font-semibold text-[var(--ink)]">
                  {seq.label}
                </span>
              </div>
              <div className="editorial-prose text-[var(--ink)]">
                {seq.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-8 rounded-lg border border-[var(--rule)] bg-[var(--surface)]/65 px-6 py-5">
          <h3 className="unified-text font-bold text-[var(--accent-secondary)] mb-1">
            {STRUCTURA_CONTENT.increatNote.heading}
          </h3>
          <div className="editorial-prose text-[var(--ink)]">
            <p>{STRUCTURA_CONTENT.increatNote.text}</p>
          </div>
        </aside>

        <SectionFooter
          plates={[FOOTER_PLATES.minstrel, FOOTER_PLATES.forest]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function TitlulView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {TITLUL_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {TITLUL_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {TITLUL_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Footnotes without the "Note de subsol" heading */}
        <aside className="mt-8 border-t border-[var(--rule)] pt-5">
          <div className="editorial-prose text-[var(--ink-muted)]">
            {TITLUL_CONTENT.footnotes.map((fn) => (
              <p key={fn.marker}>
                <sup className="font-semibold text-[var(--accent)] mr-1">{fn.marker}</sup>
                {fn.text}
              </p>
            ))}
          </div>
        </aside>

        <SectionFooter
          plates={[FOOTER_PLATES.couples, FOOTER_PLATES.solar]}
          isLong={false}
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function TemaView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {TEMA_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {TEMA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {TEMA_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <section className="mt-8 space-y-4">
          {TEMA_CONTENT.axes.map((ax, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
            >
              <h2 className="unified-text font-bold text-[var(--accent)]">
                {ax.heading}
              </h2>
              <p className="mt-1 unified-text italic text-[var(--accent-secondary)]">
                {ax.quote}
              </p>
              <div className="mt-1 editorial-prose text-[var(--ink)]">
                <p>{ax.explanation}</p>
              </div>
            </div>
          ))}
        </section>

        <SectionFooter
          plates={[FOOTER_PLATES.tema, FOOTER_PLATES.dual]}
          isLong={false}
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function SpeciaView({
  onGoHome,
  onGoAnalysis,
  onNavigate,
}: Omit<SubViewProps, 'onGoAnalysis'> & { onGoAnalysis?: () => void }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {SPECIA_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {SPECIA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {SPECIA_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.forest, FOOTER_PLATES.minstrel]}
          isLong={false}
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function LimbajView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {LIMBAJ_CONTENT.title}
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            {LIMBAJ_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="space-y-10">
          {LIMBAJ_CONTENT.categories.map((cat) => (
            <section key={cat.heading} className="space-y-4">
              <h2 className="unified-text font-bold text-[var(--accent)] border-b border-[var(--rule)] pb-2">
                {cat.heading}
              </h2>
              <div className="space-y-3.5">
                {cat.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/50 px-5 py-4"
                  >
                    <h3 className="unified-text font-semibold text-[var(--ink)]">
                      {item.name}
                    </h3>
                    <p className="mt-1 unified-text italic text-[var(--accent-secondary)]">
                      {item.quote}
                    </p>
                    <div className="mt-1 editorial-prose text-[var(--ink)]">
                      <p>{item.interpretation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.seals, FOOTER_PLATES.aurora]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}

export function OpiniiCriticeView({ onGoHome, onGoAnalysis, onNavigate }: SubViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-12 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            Opinii critice
          </h1>
          <p className="mt-2 unified-text italic text-[var(--ink-muted)]">
            Perspective istorice și contemporane asupra poeziei lui Ion Barbu
          </p>
        </header>

        <HairlineOrnament />

        <div className="space-y-7">
          {OPINII_CRITICE.map((op) => (
            <section
              key={op.critic}
              className="border-b border-[var(--rule)] pb-6 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h2 className="unified-text font-bold text-[var(--accent)]">
                  {op.critic}
                </h2>
                <span aria-hidden="true" className="text-[var(--rule)]">·</span>
                <span className="unified-text italic text-[var(--ink-muted)]">
                  {op.workWithYear}
                </span>
              </div>

              <div className="mt-2 editorial-prose text-[var(--ink)]">
                <p>{op.summary}</p>
              </div>

              {op.quote && (
                <blockquote className="mt-3 border-y border-[var(--rule)] py-3 px-4 unified-text italic text-[var(--ink)]">
                  {op.quote}
                </blockquote>
              )}
            </section>
          ))}
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.salon, FOOTER_PLATES.solar]}
          isLong
          onGoHome={onGoHome}
          onGoAnalysis={onGoAnalysis}
        />
      </article>
    </main>
  );
}
