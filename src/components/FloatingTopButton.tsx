import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function FloatingTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Sus"
      title="Sus"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#7a2e28]/70 bg-[#fdfbf7]/95 px-3.5 py-2 text-[0.84rem] font-semibold text-[#111111] shadow-md backdrop-blur-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Sus</span>
    </button>
  );
}
