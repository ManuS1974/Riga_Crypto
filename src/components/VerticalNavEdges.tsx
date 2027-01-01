import { ArrowUp, Undo2 } from 'lucide-react';

interface VerticalNavEdgesProps {
  onLessonsClick: () => void;
  onRightClick: () => void;
}
export function VerticalNavEdges({
  onLessonsClick,
  onRightClick,
}: VerticalNavEdgesProps) {
  return (
    <>
      <button
        type="button"
        onClick={onLessonsClick}
        aria-label="Înapoi la Copertă"
        title="Copertă"
        style={{
          position: 'fixed',
          left: '16px',
          bottom: '16px',
          zIndex: 45,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          height: '40px',
          padding: '0 16px',
          borderRadius: '9999px',
          border: '2px solid #7a2e28',
          backgroundColor: '#fdfbf7',
          color: '#111111',
          fontSize: '0.86rem',
          fontWeight: 700,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <Undo2 size={16} color="#7a2e28" aria-hidden="true" />
        <span>Copertă</span>
      </button>

      <button
        type="button"
        onClick={onRightClick}
        aria-label="Sus"
        title="Sus"
        style={{
          position: 'fixed',
          right: '16px',
          bottom: '16px',
          zIndex: 45,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          height: '40px',
          padding: '0 16px',
          borderRadius: '9999px',
          border: '2px solid #7a2e28',
          backgroundColor: '#fdfbf7',
          color: '#111111',
          fontSize: '0.86rem',
          fontWeight: 700,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <ArrowUp size={16} color="#7a2e28" aria-hidden="true" />
        <span>Sus</span>
      </button>
    </>
  );
}
