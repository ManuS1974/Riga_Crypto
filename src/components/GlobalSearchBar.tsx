import { useMemo, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { searchAppContent } from '../data/searchIndex';
import { SectionId } from '../types';

interface GlobalSearchBarProps {
  onNavigate: (section: SectionId) => void;
  placeholder?: string;
  compact?: boolean;
}

export function GlobalSearchBar({
  onNavigate,
  placeholder = '',
  compact = false,
}: GlobalSearchBarProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => searchAppContent(query), [query]);
  const showResults = open && query.trim().length >= 2;

  const handleSelect = (section: SectionId) => {
    setOpen(false);
    setQuery('');
    onNavigate(section);
  };

  return (
    <div className={compact ? 'relative w-full max-w-sm sm:max-w-md' : 'relative mx-auto w-full max-w-xl'}>
      <div className="relative">
        <Search
          className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] ${
            compact ? 'w-3.5 h-3.5' : 'w-4 h-4'
          }`}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTimeout(() => setOpen(false), 180);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              setQuery('');
            }
          }}
          placeholder={placeholder}
          aria-label="Caută cuvinte în aplicație"
          className={`w-full rounded-md border border-[var(--rule)] bg-[var(--surface-elevated)] font-body text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
            compact ? 'py-1.5 pl-8 pr-8 text-sm' : 'py-2 pl-10 pr-10 text-sm sm:text-base'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Șterge căutarea"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--accent)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showResults && (
        <div
          role="region"
          aria-label="Rezultate căutare"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-80 overflow-y-auto rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] shadow-lg"
        >
          {results.length === 0 ? (
            <div className="px-4 py-4 text-center text-sm text-[var(--ink-muted)]">
              Nu s-au găsit rezultate pentru „{query}”.
            </div>
          ) : (
            <ul className="divide-y divide-[var(--rule)]">
              {results.map((hit) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(hit.section)}
                    className="group w-full px-4 py-3 text-left hover:bg-[var(--accent-soft)]/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-sm font-semibold text-[var(--accent)]">
                        {hit.sectionLabel}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--accent)] transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[var(--ink)]">
                      {hit.title}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                      {hit.snippet}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
