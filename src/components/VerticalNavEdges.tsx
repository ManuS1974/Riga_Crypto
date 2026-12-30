import { ArrowLeft, ArrowUp, Undo2 } from 'lucide-react';

interface VerticalNavEdgesProps {
  rightMode: 'top' | 'back';
  onLessonsClick: () => void;
  onRightClick: () => void;
}

/**
 * Floating vertical edge buttons displayed opposite each other at the exact same
 * horizontal row on Teste, Joacă, and feedback-destination pages without overlapping text.
 */
export function VerticalNavEdges({
  rightMode,
  onLessonsClick,
  onRightClick,
}: VerticalNavEdgesProps) {
  return (
    <>
      <button
        type="button"
        onClick={onLessonsClick}
        aria-label="Spre lecții"
        title="Spre lecții"
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex w-7 sm:w-9 flex-col items-center justify-center gap-1.5 rounded-r-xl border border-l-0 border-[#7a2e28]/75 bg-[#fdfbf7]/95 py-3 text-[0.76rem] sm:text-[0.82rem] font-bold text-[#111111] shadow-md backdrop-blur-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span
          className="leading-none tracking-wide select-none whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Spre lecții
        </span>
      </button>

      <button
        type="button"
        onClick={onRightClick}
        aria-label={rightMode === 'back' ? 'Înapoi la testul corectat' : 'Sus'}
        title={rightMode === 'back' ? 'Înapoi la testul corectat' : 'Sus'}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex w-7 sm:w-9 flex-col items-center justify-center gap-1.5 rounded-l-xl border border-r-0 border-[#7a2e28]/75 bg-[#fdfbf7]/95 py-3 text-[0.76rem] sm:text-[0.82rem] font-bold text-[#111111] shadow-md backdrop-blur-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {rightMode === 'back' ? (
          <Undo2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span
          className="leading-none tracking-wide select-none whitespace-nowrap"
          style={{ writingMode: 'vertical-rl' }}
        >
          {rightMode === 'back' ? 'Înapoi' : 'Sus'}
        </span>
      </button>
    </>
  );
}
