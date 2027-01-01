import { Undo2 } from 'lucide-react';

export type BackTargetKind = 'coperta' | 'analiza' | 'dictionar' | 'feedback';

const TARGET_LABELS: Record<BackTargetKind, string> = {
  coperta: 'Copertă',
  analiza: 'Analiză',
  dictionar: 'Dicționar',
  feedback: 'Feedback test',
};

interface FloatingBackButtonProps {
  target: BackTargetKind | null;
  onBack: () => void;
}

export function FloatingBackButton({
  target,
  onBack,
}: FloatingBackButtonProps) {
  if (!target) return null;

  const label = TARGET_LABELS[target];

  return (
    <button
      type="button"
      onClick={onBack}
      aria-label={`Înapoi la ${label}`}
      title={`Înapoi la ${label}`}
      className="fixed bottom-4 left-4 z-40 inline-flex max-w-[calc(100vw-8.5rem)] items-center gap-1.5 rounded-full border-2 border-[#7a2e28]/80 bg-[#fdfbf7]/95 px-3.5 py-2 text-[0.84rem] font-bold text-[#111111] shadow-md backdrop-blur-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <Undo2 className="w-4 h-4 shrink-0 text-[#7a2e28]" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </button>
  );
}
