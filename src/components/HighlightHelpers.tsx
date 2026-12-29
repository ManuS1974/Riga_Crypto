import { Fragment, useEffect } from 'react';
import { NavTarget } from '../types';

/**
 * Renders text while coloring any stanza references (e.g. "str. 1", "str. 11–14", "Str. 23")
 * in bright poem red.
 */
export function renderWithRedStanzas(text: string) {
  const parts = text.split(/(str\.\s*\d+(?:[–-]\d+)?)/gi);
  return parts.map((part, idx) => {
    if (/^str\.\s*\d+(?:[–-]\d+)?$/i.test(part)) {
      const m = part.match(/^(str\.\s*)(\d+(?:[–-]\d+)?)$/i);
      if (m) {
        return (
          <Fragment key={idx}>
            {m[1]}
            <span className="font-bold text-[var(--poem-red)] tabular-nums">{m[2]}</span>
          </Fragment>
        );
      }
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function normalizeSearch(s: string): string {
  return s
    .replace(/\u00AD/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ș/g, 's')
    .replace(/ț/g, 't')
    .replace(/ă/g, 'a')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i');
}

/**
 * When navigating from a clickable Dictionary term, scrolls smoothly to the matching
 * stanza or text container and briefly flashes a highlight.
 */
export function useJumpHighlight(navTarget: NavTarget | null, sectionId: string) {
  useEffect(() => {
    if (!navTarget || navTarget.section !== sectionId) return;

    const timer = window.setTimeout(() => {
      let el: HTMLElement | null = null;
      if (navTarget.stanza) {
        el = document.getElementById(`stanza-${navTarget.stanza}`);
      } else if (navTarget.highlight) {
        const needle = normalizeSearch(navTarget.highlight);
        const candidates = document.querySelectorAll<HTMLElement>(
          'article p, article h2, article h3, article li, article dd, article blockquote, article div.rounded-lg'
        );
        for (const node of candidates) {
          if (normalizeSearch(node.textContent ?? '').includes(needle)) {
            el = node;
            break;
          }
        }
      }
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.remove('jump-highlight');
        void el.offsetWidth;
        el.classList.add('jump-highlight');
        window.setTimeout(() => el?.classList.remove('jump-highlight'), 2500);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [navTarget, sectionId]);
}
