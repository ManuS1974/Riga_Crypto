import { POEM_AUTHOR, POEM_STANZAS, POEM_SUBTITLE, POEM_TITLE } from '../data/poemData';
import { FOOTER_PLATES } from '../data/studyData';
import { PoemStanza, SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface PoemViewProps {
  onGoHome: () => void;
  onNavigate: (section: SectionId) => void;
}

const LEFT_STANZAS = POEM_STANZAS.slice(0, 14);
const RIGHT_STANZAS = POEM_STANZAS.slice(14);

function StanzaItem({ stanza }: { stanza: PoemStanza }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex items-start gap-2.5">
        <span className="unified-text font-medium text-[var(--ink-muted)] w-7 text-right shrink-0 select-none tabular-nums">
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

      {/* Sequence divider constrained strictly to the width of a single column */}
      {stanza.romanEnd && (
        <div
          className="mt-3.5 mb-1.5 flex w-full items-center gap-2.5"
          aria-label={`Finalul secvenței ${stanza.romanEnd}`}
        >
          <span className="h-[2px] flex-1 bg-[var(--accent)]/65" />
          <span className="unified-text font-bold tracking-widest text-[var(--accent)] px-0.5 shrink-0">
            {stanza.romanEnd}
          </span>
          <span className="h-[2px] w-8 shrink-0 bg-[var(--accent)]/65" />
        </div>
      )}

      {stanza.asteriskAfter && (
        <div
          className="my-1 text-center unified-text font-bold text-[var(--accent)]"
          aria-hidden="true"
        >
          *
        </div>
      )}
    </div>
  );
}

export function PoemView({ onGoHome, onNavigate }: PoemViewProps) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-6 py-8 sm:px-10 sm:py-12">
        <div className="mb-7">
          <GlobalSearchBar onNavigate={onNavigate} />
        </div>

        <header className="text-center">
          <h1 className="font-bold text-2xl sm:text-3xl text-[var(--ink)] projection-scale-title">
            {POEM_TITLE}
          </h1>
          <p className="mt-1.5 unified-text italic text-[var(--ink-muted)]">
            — {POEM_SUBTITLE} —
          </p>
          <p className="mt-2 unified-text font-semibold text-[var(--ink)] sm:text-right sm:pr-6">
            de {POEM_AUTHOR}
          </p>
        </header>

        <HairlineOrnament />

        {/* Two vertical columns reading sequentially 1→14 (left) and 15→27 (right); dividers stay max column width */}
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
          <span>I–V: cele cinci secvențe compoziționale</span>
          <span aria-hidden="true">·</span>
          <span>* : delimitează rama narativă de balada propriu-zisă</span>
          <span aria-hidden="true">·</span>
          <span>Versurile aldine: chemările repetitive ale lui Crypto</span>
        </div>

        <SectionFooter
          plates={[FOOTER_PLATES.forest, FOOTER_PLATES.minstrel]}
          isLong
          onGoHome={onGoHome}
        />
      </article>
    </main>
  );
}
