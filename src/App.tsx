import { useEffect, useState } from 'react';
import { SectionId } from './types';
import { UtilityBar } from './components/UtilityBar';
import { CoverView } from './components/CoverView';
import { PoemView } from './components/PoemView';
import {
  AnalysisHubView,
  CrtLiterarView,
  LimbajView,
  OpiniiCriticeView,
  SpeciaView,
  StructuraView,
  TemaView,
  TitlulView,
} from './components/AnalysisView';
import {
  ConcepteLiterareView,
  ConceptiaPoezieView,
  OpozitiiSimetriiView,
  RecurentaView,
} from './components/NewStudyViews';
import { IntroducereView, IncheiereView } from './components/SimpleViews';
import { DictionaryView } from './components/DictionaryView';
import { EssayView } from './components/EssayView';
import { QuizView } from './components/QuizView';
import { AccessGate } from './components/AccessGate';

const THEME_STORAGE_KEY = 'riga-crypto-theme';
const ACCESS_SESSION_KEY = 'riga-crypto-unlocked';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('coperta');
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ACCESS_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [isProjection, setIsProjection] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in sandboxed iframes
    }
  }, [isDark]);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

    const handleContextMenu = (e: MouseEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };
    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };
    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) {
        e.preventDefault();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod || isEditable(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === 'c' || key === 'x' || key === 's' || key === 'p' || key === 'u') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleProjection = () => {
    setIsProjection((prev) => {
      const next = !prev;
      try {
        if (next && document.documentElement.requestFullscreen && !document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (!next && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {
        // Ignore fullscreen API errors inside restricted embeds
      }
      return next;
    });
  };

  const navigateTo = (section: SectionId) => {
    if (section === 'teste') {
      setQuizSessionKey((k) => k + 1);
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goHome = () => navigateTo('coperta');
  const goPoem = () => navigateTo('text');
  const goAnalysis = () => navigateTo('analiza');

  const handleUnlock = () => {
    setIsUnlocked(true);
    try {
      sessionStorage.setItem(ACCESS_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors inside restricted embeds
    }
  };

  if (!isUnlocked) {
    return (
      <AccessGate
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        onUnlock={handleUnlock}
      />
    );
  }

  return (
    <div
      className={`min-h-screen paper-canvas protected-content text-[var(--ink)] transition-colors ${
        isProjection ? 'projection-mode' : ''
      }`}
    >
      <UtilityBar
        activeSection={activeSection}
        isDark={isDark}
        isProjection={isProjection}
        onToggleDark={() => setIsDark((d) => !d)}
        onToggleProjection={handleToggleProjection}
        onGoHome={goHome}
        onGoPoem={goPoem}
        onGoAnalysis={goAnalysis}
      />

      {activeSection === 'coperta' && (
        <CoverView onSelectSection={navigateTo} />
      )}
      {activeSection === 'introducere' && (
        <IntroducereView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'text' && (
        <PoemView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'analiza' && (
        <AnalysisHubView onSelectSubSection={navigateTo} onGoHome={goHome} />
      )}
      {activeSection === 'crt-lit' && (
        <CrtLiterarView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'structura' && (
        <StructuraView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'titlul' && (
        <TitlulView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'tema' && (
        <TemaView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'specia' && (
        <SpeciaView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'limbaj' && (
        <LimbajView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'opinii' && (
        <OpiniiCriticeView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'opozitii' && (
        <OpozitiiSimetriiView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'recurenta' && (
        <RecurentaView onGoHome={goHome} onGoAnalysis={goAnalysis} onNavigate={navigateTo} />
      )}
      {activeSection === 'conceptia' && (
        <ConceptiaPoezieView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'concepte' && (
        <ConcepteLiterareView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'incheiere' && (
        <IncheiereView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'dictionar' && (
        <DictionaryView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'eseu' && (
        <EssayView onGoHome={goHome} onNavigate={navigateTo} />
      )}
      {activeSection === 'teste' && (
        <QuizView key={quizSessionKey} onGoHome={goHome} />
      )}
    </div>
  );
}
