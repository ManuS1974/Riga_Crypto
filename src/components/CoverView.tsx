import { useState } from 'react';
import { SectionId } from '../types';
import {
  COVER_VISUAL_CRYPTO_SRC,
  COVER_VISUAL_ENIGEL_SRC,
} from '../data/studyData';
import { PageBanner } from './PageBanner';
import { HairlineOrnament } from './BotanicalIcons';

interface CoverViewProps {
  onSelectSection: (section: SectionId) => void;
}

export function CoverView({ onSelectSection }: CoverViewProps) {
  const [enigelError, setEnigelError] = useState(false);
  const [cryptoError, setCryptoError] = useState(false);

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <section className="relative rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-7">
        <PageBanner activeSection="coperta" onSelectSection={onSelectSection} />

        <HairlineOrnament />

        {/* Two poem-specific illustrations exclusive to the opening view */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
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

        <p className="mt-6 pt-4 border-t border-[var(--rule)] text-center unified-text text-[var(--ink-muted)]/85">
          Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
        </p>
      </section>
    </main>
  );
}
