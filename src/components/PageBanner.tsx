import { useState } from 'react';
import { SectionId } from '../types';
import { COVER_PORTRAIT_SRC } from '../data/studyData';
import { MushroomEmblem } from './BotanicalIcons';

interface PageBannerProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  compact?: boolean;
}

interface NavBtn {
  id: SectionId;
  label: string;
}

const TOP_ACTION_ITEMS: NavBtn[] = [
  { id: 'joaca', label: 'Joacă' },
  { id: 'teste', label: 'Teste' },
];

const LESSON_ITEMS: NavBtn[] = [
  { id: 'text', label: 'Poezia' },
  { id: 'specia', label: 'Specia' },
  { id: 'conceptia', label: 'Concepția despre poezie' },
  { id: 'concepte', label: 'Concepte literare' },
  { id: 'incheiere', label: 'Încheiere' },
];

const ANALYSIS_SUB_ITEMS: NavBtn[] = [
  { id: 'crt-lit-general', label: 'Crt. lit-date generale' },
  { id: 'crt-lit-arg', label: 'Crt. lit-argumente' },
  { id: 'structura', label: 'Structura' },
  { id: 'titlul', label: 'Titlul' },
  { id: 'tema', label: 'Tema lit.' },
  { id: 'limbaj', label: 'Limbaj artistic' },
  { id: 'opozitii', label: 'Relații de opoziție/simetrie' },
  { id: 'recurenta', label: 'Elemente de recurență' },
  { id: 'opinii', label: 'Opinii critice' },
];

const ANALYSIS_IDS: SectionId[] = [
  'analiza',
  'crt-lit-general',
  'crt-lit-arg',
  'structura',
  'titlul',
  'tema',
  'limbaj',
  'opozitii',
  'recurenta',
  'opinii',
];

function CompactNavButton({
  item,
  active,
  onClick,
  size = 'main',
}: {
  item: NavBtn;
  active: boolean;
  onClick: () => void;
  size?: 'main' | 'sub' | 'poem';
}) {
  const sizeClass =
    size === 'poem'
      ? 'px-2.5 py-1.5 text-[0.84rem] sm:text-[0.88rem] font-bold'
      : size === 'sub'
      ? 'px-2 py-1 text-[0.78rem] sm:text-[0.81rem] font-bold'
      : 'px-2.5 py-1.5 text-[0.82rem] sm:text-[0.86rem] font-bold';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`w-full h-full flex items-center justify-center rounded-md border text-center leading-tight transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${sizeClass} ${
        active
          ? 'border-[#7a2e28] bg-[#f4e2e0] text-[#111111] shadow-xs ring-1 ring-[#7a2e28]/30'
          : 'border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea]'
      }`}
    >
      <span className="text-center">{item.label}</span>
    </button>
  );
}

export function PageBanner({
  activeSection,
  onSelectSection,
  compact = false,
}: PageBannerProps) {
  const [portraitError, setPortraitError] = useState(false);

  const isIntro = activeSection === 'introducere';

  return (
    <div className="mb-5 border-b border-[var(--rule)] pb-4">
      {/* Top masthead: Portrait + artistic "Introducere" label BELOW it, positioned cleanly in TOP-LEFT */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => onSelectSection('introducere')}
          title="Introducere"
          aria-label="Portretul lui Ion Barbu — deschide secțiunea Introducere"
          aria-current={isIntro ? 'page' : undefined}
          className="group flex flex-col items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-md"
        >
          <span
            className={`overflow-hidden rounded-md border bg-[var(--surface)] aspect-[3/4] transition-all duration-200 ${
              compact ? 'w-14 sm:w-16 md:w-[4.5rem]' : 'w-18 sm:w-20 md:w-24'
            } ${
              isIntro
                ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40'
                : 'border-[var(--rule)] group-hover:border-[var(--accent)] group-hover:shadow-sm'
            }`}
          >
            {!portraitError ? (
              <img
                src={COVER_PORTRAIT_SRC}
                alt="Portretul poetului și matematicianului Ion Barbu"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="h-full w-full object-cover object-top plate-image transition-transform duration-300 group-hover:scale-[1.04]"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center p-1 text-center text-[0.7rem] text-[var(--ink-muted)]">
                Ion Barbu
              </span>
            )}
          </span>
          <span
            className={`mt-1 section-artistic-title italic text-[0.95rem] sm:text-[1.02rem] leading-none transition-colors ${
              isIntro
                ? 'text-[var(--poem-red)] underline decoration-[var(--poem-red)]/50 underline-offset-2'
                : 'text-[var(--accent)] group-hover:text-[var(--poem-red)]'
            }`}
          >
            Introducere
          </span>
        </button>

        {/* Title, author, and mushroom-flanked subtitle centered beside the top-left portrait */}
        <div className="flex-1 min-w-0 sm:pt-1 sm:pr-14 md:pr-20">
          <h2
            className={`text-center font-calligraphy leading-[1.12] text-[var(--accent)] text-balance ${
              compact
                ? 'text-[clamp(1.65rem,3.6vw,2.75rem)]'
                : 'text-[clamp(1.85rem,4.3vw,3.55rem)]'
            }`}
          >
            Riga Crypto și lapona Enigel
          </h2>
          <p className="mt-0.5 text-center sm:text-right unified-text font-semibold tracking-wide text-[var(--ink)] sm:pr-4 md:pr-10">
            de Ion Barbu
          </p>

          <div className="mt-2 flex items-center justify-center gap-2 sm:gap-3 text-center">
            <MushroomEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[var(--accent)]" />
            <p className="font-body italic text-[0.86rem] sm:text-[0.94rem] text-[var(--ink)]">
              text poetic modernist, baladă cultă, per. interbelică: 1924, 1930
            </p>
            <MushroomEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[var(--accent)]" />
          </div>
        </div>
      </div>

      {/* Navigation: Joacă & Teste centered first at top, lesson buttons next, Analiză centered above its sub-buttons */}
      <nav aria-label="Navigare rapidă între secțiuni" className="mt-4 mx-auto max-w-4xl space-y-2.5">
        {/* 1. First row, centered: Joacă and Teste */}
        <div className="mx-auto grid max-w-xs sm:max-w-sm grid-cols-2 gap-2">
          {TOP_ACTION_ITEMS.map((item) => (
            <CompactNavButton
              key={item.id}
              item={item}
              active={activeSection === item.id}
              onClick={() => onSelectSection(item.id)}
              size="main"
            />
          ))}
        </div>

        {/* 2. Core lesson buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 sm:gap-2">
          {LESSON_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={idx === 4 ? 'col-span-2 sm:col-span-1 w-1/2 sm:w-full mx-auto' : ''}
            >
              <CompactNavButton
                item={item}
                active={activeSection === item.id}
                onClick={() => onSelectSection(item.id)}
                size={item.id === 'text' ? 'poem' : 'main'}
              />
            </div>
          ))}
        </div>

        {/* 3. Analiză centered directly above its sub-buttons */}
        <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 p-2 sm:p-2.5 space-y-2">
          <div className="flex justify-center">
            <div className="w-40 sm:w-48">
              <CompactNavButton
                item={{ id: 'analiza', label: 'Analiză' }}
                active={ANALYSIS_IDS.includes(activeSection)}
                onClick={() => onSelectSection('analiza')}
                size="main"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {ANALYSIS_SUB_ITEMS.map((sub) => (
              <CompactNavButton
                key={sub.id}
                item={sub}
                active={activeSection === sub.id}
                onClick={() => onSelectSection(sub.id)}
                size="sub"
              />
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
