import { POEM_AUTHOR, POEM_STANZAS, POEM_SUBTITLE, POEM_TITLE } from '../data/poemData';
import { FOOTER_PLATES } from '../data/studyData';
import { NavTarget, PoemStanza, SectionId } from '../types';
import { PageBanner } from './PageBanner';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { useJumpHighlight } from './HighlightHelpers';

interface PoemViewProps {
  onNavigate: (section: SectionId) => void;
  navTarget: NavTarget | null;
}

const LEFT_STANZAS = POEM_STANZAS.slice(0, 14);
const RIGHT_STANZAS = POEM_STANZAS.slice(14);

function StanzaItem({ stanza }: { stanza: PoemStanza }) {
  return (
    <div id={`stanza-${stanza.number}`} className="break-inside-avoid scroll-mt-24 px-1.5 py-1 transition-colors">
      <div className="flex items-start gap-2.5">
        <span className="unified-text font-bold text-[var(--poem-red)] w-7 text-right shrink-0 select-none tabular-nums">
          {stanza.number}.
        </span>
        <div className="flex-1 unified-text leading-[1.52] text-[var(--ink)]">
          {stanza.lines.map((line, idx) => (
            <div key={idx} className={line.bold ? 'font-bold text-[var(--ink)]' : ''}>
              {line.text}
            </div>
          ))}
        </div>
      </div>

      {/* Sequence divider in the exact same bright red tone as stanza numbers */}
      {stanza.romanEnd && (
        <div
          className="mt-3.5 mb-1.5 flex w-full items-center gap-2.5"
          aria-label={`Finalul secvenței ${stanza.romanEnd}`}
        >
          <span className="h-[2px] flex-1 bg-[var(--poem-red)]" />
          <span className="unified-text font-bold tracking-widest text-[var(--poem-red)] px-0.5 shrink-0">
            {stanza.romanEnd}
          </span>
          <span className="h-[2px] w-8 shrink-0 bg-[var(--poem-red)]" />
        </div>
      )}

      {stanza.asteriskAfter && (
        <div
          className="my-1 text-center unified-text font-bold text-[var(--poem-red)]"
          aria-hidden="true"
        >
          *
        </div>
      )}
    </div>
  );
}

export function PoemView({ onNavigate, navTarget }: PoemViewProps) {
  useJumpHighlight(navTarget, 'text');

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <PageBanner activeSection="text" onSelectSection={onNavigate} compact />

        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            {POEM_TITLE}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            — {POEM_SUBTITLE} —
          </p>
          <p className="mt-1 unified-text font-semibold text-[var(--ink)]">
            de {POEM_AUTHOR}
          </p>
          <div className="mt-3 mx-auto max-w-3xl editorial-prose text-[var(--ink-muted)]">
            <p>
              Cântecul menestrelului se desface aici în toată întregimea sa, despărțit în cele cinci tablouri ale poveștii; numerele roșii însoțesc fiecare treaptă a drumului dintre umbră și soare.
            </p>
          </div>
        </header>

        <HairlineOrnament />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 items-start">
          <div className="flex flex-col gap-3">
            {LEFT_STANZAS.map((stanza) => (
              <StanzaItem key={stanza.number} stanza={stanza} />
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {RIGHT_STANZAS.map((stanza) => (
              <StanzaItem key={stanza.number} stanza={stanza} />
            ))}
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 unified-text text-[var(--ink-muted)]">
          <span>
            <span className="font-bold text-[var(--poem-red)]">I–V</span>: cele cinci secvențe compoziționale
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <span className="font-bold text-[var(--poem-red)]">*</span>: delimitează rama narativă de balada propriu-zisă
          </span>
          <span aria-hidden="true">·</span>
          <span>Versurile aldine: chemările repetitive ale lui Crypto</span>
        </div>

        <SectionFooter plates={[FOOTER_PLATES.forest, FOOTER_PLATES.minstrel]} />
      </article>
    </main>
  );
}
