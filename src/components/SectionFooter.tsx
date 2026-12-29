import { useState } from 'react';
import { FooterPlate } from '../types';

interface SectionFooterProps {
  plate?: FooterPlate;
  plates?: FooterPlate[];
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
      <figcaption className="mt-2 text-center unified-text italic text-[var(--ink-muted)]">
        {plate.caption}
      </figcaption>
    </figure>
  );
}

export function SectionFooter({ plate, plates }: SectionFooterProps) {
  const displayPlates = plates && plates.length > 0 ? plates : plate ? [plate] : [];

  return (
    <footer className="mt-10 pt-8 border-t border-[var(--rule)]">
      {displayPlates.length === 1 && (
        <div className="mx-auto max-w-3xl">
          <PlateCard plate={displayPlates[0]} />
        </div>
      )}

      {displayPlates.length >= 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {displayPlates.map((p) => (
            <PlateCard key={p.id} plate={p} />
          ))}
        </div>
      )}

      <p className="mt-6 text-center unified-text text-[var(--ink-muted)]/85">
        Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
      </p>
    </footer>
  );
}
