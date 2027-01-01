import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { searchAppContent } from '../data/searchIndex';
import { SectionId } from '../types';

interface GlobalSearchBarProps {
  onNavigate: (section: SectionId) => void;
  placeholder?: string;
  compact?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

export function GlobalSearchBar({
  onNavigate,
  placeholder = 'Caută...',
  compact = false,
  onExpandedChange,
}: GlobalSearchBarProps) {
  const [expanded, setExpanded] = useState(!compact);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    onExpandedChange?.(expanded);
  }, [expanded, onExpandedChange]);

  const results = useMemo(() => searchAppContent(query), [query]);
  const showResults = expanded && open && query.trim().length >= 2;

  const handleExpand = () => {
    setExpanded(true);
    setOpen(true);
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleCollapse = () => {
    setQuery('');
    setOpen(false);
    if (compact) setExpanded(false);
  };

  const handleSelect = (section: SectionId) => {
    setOpen(false);
    setQuery('');
    if (compact) setExpanded(false);
    onNavigate(section);
  };

  if (compact && !expanded) {
    return (
      <button
        type="button"
        onClick={handleExpand}
        aria-label="Caută în aplicație"
        title="Caută în aplicație"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--rule)] bg-[#fdfbf7] font-bold text-[#111111] hover:border-[var(--accent)] hover:bg-[#f6ecea] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <Search className="w-4 h-4" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div
      className={
        compact
          ? 'relative w-full max-w-[14rem] sm:max-w-xs md:max-w-sm transition-all'
          : 'relative mx-auto w-full max-w-xl'
      }
    >
      <div className="relative">
        <Search
          className={`pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] ${
            compact ? 'w-3.5 h-3.5' : 'w-4 h-4'
          }`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTimeout(() => {
              setOpen(false);
              if (compact && query.trim().length === 0) {
                setExpanded(false);
              }
            }, 180);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              handleCollapse();
            }
          }}
          placeholder={placeholder}
          aria-label="Caută cuvinte în aplicație"
          className={`w-full rounded-md border border-[var(--accent)] bg-[var(--surface-elevated)] font-body text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
            compact ? 'h-8 py-1 pl-8 pr-8 text-sm' : 'py-2 pl-10 pr-10 text-sm sm:text-base'
          }`}
        />
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleCollapse}
          aria-label="Închide căutarea"
          title="Închide căutarea"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--accent)] cursor-pointer p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {showResults && (
        <div
          role="region"
          aria-label="Rezultate căutare"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-80 min-w-[16rem] sm:min-w-[20rem] overflow-y-auto rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] shadow-lg"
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
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelect(hit.section)}
                    className="group w-full px-4 py-3 text-left hover:bg-[var(--accent-soft)]/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-sm font-bold text-[var(--accent)]">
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
