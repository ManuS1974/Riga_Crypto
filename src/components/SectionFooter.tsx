import { ArrowUp, Home, ArrowLeft } from 'lucide-react';
import { FooterPlate } from '../types';
import { useState } from 'react';

interface SectionFooterProps {
  plate?: FooterPlate;
  plates?: FooterPlate[];
  isLong?: boolean;
  onGoHome: () => void;
  onGoAnalysis?: () => void;
}

function PlateCard({ plate }: { plate: FooterPlate }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="flex flex-col">
      <div className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--surface)] aspect-[16/9]">
        {!imgFailed ? (
          <img
            src={plate.src}
            alt={plate.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover plate-image transition-transform duration-500 hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center text-[var(--ink-muted)]">
            <p className="font-display italic text-xl">{plate.caption}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-center unified-text italic text-[var(--ink-muted)]">
        {plate.caption}
      </figcaption>
    </figure>
  );
}

export function SectionFooter({
  plate,
  plates,
  isLong = false,
  onGoHome,
  onGoAnalysis,
}: SectionFooterProps) {
  const displayPlates = plates && plates.length > 0 ? plates : plate ? [plate] : [];
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-12 pt-9 border-t border-[var(--rule)]">
      {/* Poetic & section-relevant visual plates distinct from pag pornire — NO stanza number references */}
      {displayPlates.length === 1 && (
        <div className="mx-auto max-w-3xl">
          <PlateCard plate={displayPlates[0]} />
        </div>
      )}

      {displayPlates.length >= 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
          {displayPlates.map((p) => (
            <PlateCard key={p.id} plate={p} />
          ))}
        </div>
      )}

      {/* Quick return navigation */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pb-2">
        {isLong && (
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--rule)] bg-[var(--surface-elevated)] px-5 py-2.5 unified-text font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sus</span>
          </button>
        )}

        {onGoAnalysis && (
          <button
            type="button"
            onClick={onGoAnalysis}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--rule)] bg-[var(--surface-elevated)] px-5 py-2.5 unified-text font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Analiză</span>
          </button>
        )}

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 unified-text font-medium text-[#fdfbf7] dark:text-[#141619] hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>pag pornire</span>
        </button>
      </div>

      <p className="mt-4 text-center unified-text text-[var(--ink-muted)]/85">
        Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
      </p>
    </footer>
  );
}
