import { hyphenateSync } from 'hyphen/ro';

const processedNodes = new WeakSet<Text>();
const LONG_WORD_RE = /\p{L}{6,}/u;
const JUSTIFIED_SELECTOR = '.editorial-prose, .text-justify-ro';

/**
 * Inserts invisible soft hyphens (\u00AD) using Romanian TeX/Liang patterns
 * inside justified text containers so every browser (including Safari/iOS and Chrome)
 * justifies prose cleanly without wide rivers of whitespace between words.
 */
export function hyphenateRomanianDom(root: HTMLElement | null): void {
  if (!root) return;

  const containers = root.querySelectorAll<HTMLElement>(JUSTIFIED_SELECTOR);
  containers.forEach((container) => {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SCRIPT' || tag === 'STYLE') {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    let current = walker.nextNode() as Text | null;
    while (current) {
      if (!processedNodes.has(current)) {
        const raw = current.nodeValue;
        if (raw && !raw.includes('\u00AD') && LONG_WORD_RE.test(raw)) {
          const updated = hyphenateSync(raw, { minWordLength: 6 });
          if (updated !== raw) {
            current.nodeValue = updated;
          }
        }
        processedNodes.add(current);
      }
      current = walker.nextNode() as Text | null;
    }
  });
}
