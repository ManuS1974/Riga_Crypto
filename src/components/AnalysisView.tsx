import { POEM_STANZAS } from '../data/poemData';
import {
  CRT_LITERAR_ARG_CONTENT,
  CRT_LITERAR_GENERAL_CONTENT,
  FOOTER_PLATES,
  LIMBAJ_CONTENT,
  OPINII_CRITICE,
  SPECIA_CONTENT,
  STRUCTURA_CONTENT,
  TEMA_CONTENT,
  TITLUL_CONTENT,
} from '../data/studyData';
import { NavTarget, PoemStanza, SectionId } from '../types';
import { PageBanner } from './PageBanner';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { renderWithRedStanzas, useJumpHighlight } from './HighlightHelpers';

interface AnalysisHubProps {
  onSelectSubSection: (id: SectionId) => void;
  navTarget?: NavTarget | null;
}

export function AnalysisHubView({ onSelectSubSection, navTarget = null }: AnalysisHubProps) {
  useJumpHighlight(navTarget, 'analiza');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <section className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="analiza" onSelectSection={onSelectSubSection} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            Repere de interpretare critică
          </h1>
          <div className="mt-2 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>
              Fiecare unghi de lectură luminează o altă fațetă a baladei — de la orizontul modernismului și arhitectura narativă, până la muzica simbolurilor, oglindirile simetrice și glasurile criticii.
            </p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5">
            <h2 className="unified-text font-bold text-[var(--accent)]">
              Direcție estetică și construcție
            </h2>
            <p className="unified-text text-justify-ro text-[var(--ink)]">
              Urmărește încadrarea în lirica interbelică, susținerea argumentată a apartenenței la modernism și decupajul compozițional în secvențe și planuri narative.
            </p>
          </div>

          <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5">
            <h2 className="unified-text font-bold text-[var(--accent)]">
              Sensuri, simboluri și contraste
            </h2>
            <p className="unified-text text-justify-ro text-[var(--ink)]">
              Aprofundează semnificația numelor din frontispiciu, drama cunoașterii dintre regnul umed și idealul solar, precum și oglindirile simetrice dintre lumi.
            </p>
          </div>

          <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5">
            <h2 className="unified-text font-bold text-[var(--accent)]">
              Expresivitate și ecou în critică
            </h2>
            <p className="unified-text text-justify-ro text-[var(--ink)]">
              Pune în lumină alchimia lexicală și recurența motivelor-cheie alături de judecățile esențiale formulate de exegeții operei barbiene.
            </p>
          </div>
        </div>

        <SectionFooter plates={[FOOTER_PLATES.dual, FOOTER_PLATES.tema]} />
      </section>
    </main>
  );
}

interface SubViewProps {
  onNavigate: (id: SectionId) => void;
  navTarget: NavTarget | null;
}

export function CrtLiterarGeneralView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'crt-lit-general');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="crt-lit-general" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {CRT_LITERAR_GENERAL_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {CRT_LITERAR_GENERAL_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{CRT_LITERAR_GENERAL_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <section className="space-y-2 editorial-prose text-[var(--ink)]">
          {CRT_LITERAR_GENERAL_CONTENT.overview.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5 text-center">
            Trăsături generale ale poeziei moderniste
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CRT_LITERAR_GENERAL_CONTENT.traits.map((tr) => (
              <div
                key={tr.heading}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/45 px-5 py-4 space-y-1"
              >
                <h3 className="unified-text font-bold text-[var(--ink)]">
                  {tr.heading}
                </h3>
                <p className="unified-text text-justify-ro text-[var(--ink-muted)]">
                  {tr.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5 text-center">
            Opinii teoretice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CRT_LITERAR_GENERAL_CONTENT.authorities.map((auth) => (
              <div
                key={auth.author}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5"
              >
                <div className="unified-text font-bold text-[var(--accent)]">
                  {auth.author}
                </div>
                <div className="unified-text italic text-[var(--accent-secondary)]">
                  {auth.work}
                </div>
                <p className="unified-text text-justify-ro text-[var(--ink)]">
                  {auth.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.salon, FOOTER_PLATES.prism]} />
      </article>
    </main>
  );
}

export function CrtLiterarArgView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'crt-lit-arg');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="crt-lit-arg" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {CRT_LITERAR_ARG_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {CRT_LITERAR_ARG_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{CRT_LITERAR_ARG_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <section className="space-y-8">
          {CRT_LITERAR_ARG_CONTENT.arguments.map((arg) => (
            <div
              key={arg.number}
              className="space-y-3 pt-5 border-t border-[var(--rule)] first:border-t-0 first:pt-0"
            >
              <h2 className="section-artistic-title text-lg sm:text-[1.35rem] text-[var(--accent)] sm:whitespace-nowrap">
                {arg.number}. {arg.heading}
              </h2>
              <div className="editorial-prose text-[var(--ink)]">
                <p>{renderWithRedStanzas(arg.explanation)}</p>
              </div>

              {arg.increatNote && (
                <aside className="mt-3 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)]/35 px-5 py-4">
                  <h3 className="unified-text font-bold text-[var(--accent)] mb-1">
                    {arg.increatNote.heading}
                  </h3>
                  <div className="editorial-prose text-[var(--ink)]">
                    <p>{arg.increatNote.text}</p>
                  </div>
                </aside>
              )}

              <div className="space-y-3 pt-1">
                {arg.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4"
                  >
                    <div className="unified-text font-semibold text-[var(--accent-secondary)]">
                      {ex.label}
                    </div>
                    <p className="mt-1 unified-text italic text-[var(--ink)]">
                      {renderWithRedStanzas(ex.quote)}
                    </p>
                    <div className="mt-1 editorial-prose text-[var(--ink-muted)]">
                      <p>{renderWithRedStanzas(ex.note)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <SectionFooter plates={[FOOTER_PLATES.aurora, FOOTER_PLATES.salon]} />
      </article>
    </main>
  );
}

function InlineStanzaCard({ stanza }: { stanza: PoemStanza }) {
  return (
    <div className="flex items-start gap-2 break-inside-avoid">
      <span className="unified-text font-bold text-[var(--poem-red)] w-6 text-right shrink-0 tabular-nums select-none">
        {stanza.number}.
      </span>
      <div className="flex-1 unified-text leading-[1.48] text-[var(--ink)]">
        {stanza.lines.map((line, i) => (
          <div key={i} className={line.bold ? 'font-bold text-[var(--ink)]' : ''}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StructuraView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'structura');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="structura" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {STRUCTURA_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {STRUCTURA_CONTENT.subtitle}
          </p>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          <p>{renderWithRedStanzas(STRUCTURA_CONTENT.intro)}</p>
        </div>

        <div className="mt-8 space-y-9">
          {STRUCTURA_CONTENT.sequences.map((seq) => {
            const [startNum, endNum] = seq.stanzaRange;
            const seqStanzas = POEM_STANZAS.filter(
              (st) => st.number >= startNum && st.number <= endNum
            );
            const mid = Math.ceil(seqStanzas.length / 2);
            const leftCol = seqStanzas.slice(0, mid);
            const rightCol = seqStanzas.slice(mid);

            return (
              <section
                key={seq.roman}
                className="border-t border-[var(--rule)] pt-7 first:border-t-0 first:pt-0 space-y-4"
              >
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h2 className="section-artistic-title text-2xl text-[var(--accent)]">
                    {seq.roman}
                  </h2>
                  <span aria-hidden="true" className="text-[var(--rule)]">·</span>
                  <span className="unified-text font-semibold text-[var(--ink-muted)]">
                    {renderWithRedStanzas(seq.stanzaLabel)}
                  </span>
                  <span aria-hidden="true" className="text-[var(--rule)]">·</span>
                  <span className="unified-text font-semibold text-[var(--ink)]">
                    {seq.label}
                  </span>
                </div>

                {/* Corresponding stanzas shown inline in 2 vertical columns BEFORE interpretation */}
                <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/50 px-4 py-4 sm:px-6 sm:py-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 items-start">
                    <div className="flex flex-col gap-3">
                      {leftCol.map((st) => (
                        <InlineStanzaCard key={st.number} stanza={st} />
                      ))}
                    </div>
                    {rightCol.length > 0 && (
                      <div className="flex flex-col gap-3">
                        {rightCol.map((st) => (
                          <InlineStanzaCard key={st.number} stanza={st} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Interpretation paragraphs */}
                <div className="editorial-prose text-[var(--ink)]">
                  {seq.paragraphs.map((p, idx) => (
                    <p key={idx}>{renderWithRedStanzas(p)}</p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <SectionFooter plates={[FOOTER_PLATES.minstrel, FOOTER_PLATES.forest]} />
      </article>
    </main>
  );
}

export function TitlulView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'titlul');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="titlul" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {TITLUL_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {TITLUL_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{TITLUL_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="editorial-prose text-[var(--ink)]">
          {TITLUL_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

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

        <SectionFooter plates={[FOOTER_PLATES.couples, FOOTER_PLATES.solar]} />
      </article>
    </main>
  );
}

export function TemaView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'tema');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="tema" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {TEMA_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {TEMA_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{TEMA_CONTENT.intro}</p>
          </div>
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

        <SectionFooter plates={[FOOTER_PLATES.tema, FOOTER_PLATES.dual]} />
      </article>
    </main>
  );
}

export function SpeciaView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'specia');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="specia" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {SPECIA_CONTENT.title}
          </h1>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{SPECIA_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <section className="space-y-2.5">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
            {SPECIA_CONTENT.definitionHeading}
          </h2>
          <div className="editorial-prose text-[var(--ink)]">
            {SPECIA_CONTENT.definitionParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
            {SPECIA_CONTENT.specificsHeading}
          </h2>
          <div className="space-y-3.5">
            {SPECIA_CONTENT.specifics.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-1.5"
              >
                <h3 className="unified-text font-bold text-[var(--ink)]">
                  {item.heading}
                </h3>
                <div className="editorial-prose text-[var(--ink)]">
                  <p>{item.text}</p>
                </div>
                <p className="unified-text italic text-[var(--accent-secondary)]">
                  {item.quote}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionFooter plates={[FOOTER_PLATES.forest, FOOTER_PLATES.minstrel]} />
      </article>
    </main>
  );
}

export function LimbajView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'limbaj');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="limbaj" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {LIMBAJ_CONTENT.title}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            {LIMBAJ_CONTENT.subtitle}
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>{LIMBAJ_CONTENT.intro}</p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="space-y-9">
          {LIMBAJ_CONTENT.categories.map((cat) => (
            <section key={cat.heading} className="space-y-3.5">
              <h2 className="section-artistic-title text-2xl text-[var(--accent)] border-b border-[var(--rule)] pb-1.5">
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
                      {renderWithRedStanzas(item.quote)}
                    </p>
                    <div className="mt-1 editorial-prose text-[var(--ink)]">
                      <p>{renderWithRedStanzas(item.interpretation)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <SectionFooter plates={[FOOTER_PLATES.seals, FOOTER_PLATES.aurora]} />
      </article>
    </main>
  );
}

export function OpiniiCriticeView({ onNavigate, navTarget }: SubViewProps) {
  useJumpHighlight(navTarget, 'opinii');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="opinii" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            Opinii critice
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            Perspective istorice și contemporane asupra poeziei lui Ion Barbu
          </p>
          <div className="mt-2.5 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>
              De-a lungul deceniilor, vocile esențiale ale criticii românești au descifrat în această baladă nu doar o poveste stranie, ci o piatră de hotar a liricii moderne.
            </p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="space-y-6">
          {OPINII_CRITICE.map((op) => (
            <section
              key={op.critic}
              className="border-b border-[var(--rule)] pb-6 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h2 className="section-artistic-title text-2xl text-[var(--accent)]">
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
                <blockquote className="mt-3 border-y border-[var(--rule)] py-3 px-4 unified-text italic text-justify-ro text-[var(--ink)]">
                  {op.quote}
                </blockquote>
              )}
            </section>
          ))}
        </div>

        <SectionFooter plates={[FOOTER_PLATES.salon, FOOTER_PLATES.solar]} />
      </article>
    </main>
  );
}
