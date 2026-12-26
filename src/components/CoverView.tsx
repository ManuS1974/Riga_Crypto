import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SectionId } from '../types';
import {
  COVER_PORTRAIT_SRC,
  COVER_VISUAL_CRYPTO_SRC,
  COVER_VISUAL_ENIGEL_SRC,
} from '../data/studyData';
import { MushroomEmblem, HairlineOrnament } from './BotanicalIcons';
import { GlobalSearchBar } from './GlobalSearchBar';

interface CoverViewProps {
  onSelectSection: (section: SectionId) => void;
}

interface NavItem {
  id: SectionId;
  label: string;
}

// Symmetrical 2-column grid (4 + 4) below the centered first button ("Concepția despre poezie")
// Note: "Încheiere" appears before "Eseul structurat" (spelled exactly "Eseul structurat").
const LEFT_COLUMN: NavItem[] = [
  { id: 'introducere', label: 'Introducere' },
  { id: 'text', label: 'Poezia' },
  { id: 'analiza', label: 'Analiză' },
  { id: 'concepte', label: 'Concepte literare' },
];

const RIGHT_COLUMN: NavItem[] = [
  { id: 'dictionar', label: 'Dicționar' },
  { id: 'incheiere', label: 'Încheiere' },
  { id: 'eseu', label: 'Eseul structurat' },
  { id: 'teste', label: 'Teste-grilă' },
];

function CoverButton({ item, onClick }: { item: NavItem; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full flex items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] px-11 py-3.5 text-center transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
}

export function CoverView({ onSelectSection }: CoverViewProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [enigelError, setEnigelError] = useState(false);
  const [cryptoError, setCryptoError] = useState(false);

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-8 projection-container">
      <section className="relative rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-6 sm:px-8 sm:py-9">
        {/* Reduced Author Portrait in top-right corner — clickable button leading to Introducere */}
        <div className="flex justify-end sm:mb-0 mb-4">
          <button
            type="button"
            onClick={() => onSelectSection('introducere')}
            title="Introducere"
            aria-label="Portretul lui Ion Barbu — deschide secțiunea Introducere"
            className="group w-20 sm:w-24 md:w-28 overflow-hidden rounded-md border border-[var(--rule)] bg-[var(--surface)] aspect-[3/4] transition-all duration-200 hover:border-[var(--accent)] hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {!portraitError ? (
              <img
                src={COVER_PORTRAIT_SRC}
                alt="Portretul poetului și matematicianului Ion Barbu"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="h-full w-full object-cover object-top plate-image transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-2 text-center unified-text text-[var(--ink-muted)]">
                Ion Barbu
              </div>
            )}
          </button>
        </div>

        {/* Single-line calligraphic title + author name right-aligned below (scales gracefully in narrow embeds) */}
        <div className="mt-2 sm:-mt-8 max-w-4xl mx-auto">
          <h1 className="text-center font-calligraphy text-[clamp(1.75rem,4.5vw,4rem)] leading-[1.15] text-[var(--accent)] text-balance">
            Riga Crypto și lapona Enigel
          </h1>
          <p className="mt-1 text-right unified-text font-semibold tracking-wide text-[var(--ink)] pr-1 sm:pr-4">
            de Ion Barbu
          </p>
        </div>

        {/* Centered subtitle flanked by two botanical mushroom emblems */}
        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4 text-center text-[var(--ink-muted)]">
          <MushroomEmblem className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[var(--accent)]" />
          <p className="unified-text italic text-[var(--ink)]">
            text poetic modernist, baladă cultă, per. interbelică: 1924, 1930
          </p>
          <MushroomEmblem className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[var(--accent)]" />
        </div>

        {/* Centered global search box directly below the poem description */}
        <div className="mt-6">
          <GlobalSearchBar onNavigate={onSelectSection} />
        </div>

        <HairlineOrnament />

        {/* Navigation menu */}
        <nav aria-label="Cuprinsul ghidului literar" className="mx-auto max-w-4xl space-y-4">
          {/* First row: Concepția despre poezie and Specia side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectSection('conceptia')}
              className="group w-full flex items-center justify-center rounded-lg border border-[var(--accent)]/60 bg-[var(--surface-elevated)] px-6 py-3.5 text-center transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className="unified-text font-semibold text-[var(--accent)] transition-colors">
                Concepția despre poezie
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectSection('specia')}
              className="group w-full flex items-center justify-center rounded-lg border border-[var(--accent)]/60 bg-[var(--surface-elevated)] px-6 py-3.5 text-center transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className="unified-text font-semibold text-[var(--accent)] transition-colors">
                Specia
              </span>
            </button>
          </div>

          {/* Two symmetrical vertical columns (4 + 4) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="flex flex-col gap-3.5">
              {LEFT_COLUMN.map((item) => (
                <CoverButton
                  key={item.id}
                  item={item}
                  onClick={() => onSelectSection(item.id)}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3.5">
              {RIGHT_COLUMN.map((item) => (
                <CoverButton
                  key={item.id}
                  item={item}
                  onClick={() => onSelectSection(item.id)}
                />
              ))}
            </div>
          </div>
        </nav>

        {/* Two poem-specific illustrations exclusive to pag pornire */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {!enigelError && (
            <figure>
              <div className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--surface)] aspect-[16/9]">
                <img
                  src={COVER_VISUAL_ENIGEL_SRC}
                  alt="Ilustrație reprezentând lapona Enigel cu renii în ținuturile nordice sub discul solar"
                  referrerPolicy="no-referrer"
                  onError={() => setEnigelError(true)}
                  className="h-full w-full object-cover plate-image"
                />
              </div>
              <figcaption className="mt-2 text-center unified-text italic text-[var(--ink-muted)]">
                Lapona Enigel — drumul spre lumina solară
              </figcaption>
            </figure>
          )}

          {!cryptoError && (
            <figure>
              <div className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--surface)] aspect-[16/9]">
                <img
                  src={COVER_VISUAL_CRYPTO_SRC}
                  alt="Ilustrație botanică a poienii umede cu regele-ciupercă, ghioci și toporași"
                  referrerPolicy="no-referrer"
                  onError={() => setCryptoError(true)}
                  className="h-full w-full object-cover plate-image"
                />
              </div>
              <figcaption className="mt-2 text-center unified-text italic text-[var(--ink-muted)]">
                Riga Crypto — împărăția umbrei și a poienii
              </figcaption>
            </figure>
          )}
        </div>

        <p className="mt-7 pt-4 border-t border-[var(--rule)] text-center unified-text text-[var(--ink-muted)]/85">
          Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
        </p>
      </section>
    </main>
  );
}
