import { useEffect, useState } from 'react';
import { NavTarget, SectionId } from './types';
import { UtilityBar } from './components/UtilityBar';
import { CoverView } from './components/CoverView';
import { PoemView } from './components/PoemView';
import {
  AnalysisHubView,
  CrtLiterarArgView,
  CrtLiterarGeneralView,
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
import { QuizView } from './components/QuizView';
import { AccessGate } from './components/AccessGate';
import { FloatingTopButton } from './components/FloatingTopButton';

const THEME_STORAGE_KEY = 'riga-crypto-theme';
const ACCESS_SESSION_KEY = 'riga-crypto-unlocked';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('coperta');
  const [navTarget, setNavTarget] = useState<NavTarget | null>(null);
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

  // Sync projection state when user exits browser fullscreen
  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsProjection(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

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

  const navigateTo = (section: SectionId, target?: Omit<NavTarget, 'key'>) => {
    if (section === 'teste') {
      setQuizSessionKey((k) => k + 1);
    }
    setActiveSection(section);
    if (target) {
      setNavTarget({ ...target, section, key: Date.now() });
    } else {
      setNavTarget(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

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
        isDark={isDark}
        isProjection={isProjection}
        onToggleDark={() => setIsDark((d) => !d)}
        onToggleProjection={handleToggleProjection}
        onNavigate={navigateTo}
      />

      {activeSection === 'coperta' && (
        <CoverView onSelectSection={navigateTo} />
      )}
      {activeSection === 'introducere' && (
        <IntroducereView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'text' && (
        <PoemView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'analiza' && (
        <AnalysisHubView onSelectSubSection={navigateTo} />
      )}
      {activeSection === 'crt-lit-general' && (
        <CrtLiterarGeneralView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'crt-lit-arg' && (
        <CrtLiterarArgView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'structura' && (
        <StructuraView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'titlul' && (
        <TitlulView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'tema' && (
        <TemaView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'specia' && (
        <SpeciaView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'limbaj' && (
        <LimbajView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'opinii' && (
        <OpiniiCriticeView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'opozitii' && (
        <OpozitiiSimetriiView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'recurenta' && (
        <RecurentaView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'conceptia' && (
        <ConceptiaPoezieView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'concepte' && (
        <ConcepteLiterareView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'incheiere' && (
        <IncheiereView onNavigate={navigateTo} navTarget={navTarget} />
      )}
      {activeSection === 'dictionar' && (
        <DictionaryView onNavigate={navigateTo} />
      )}
      {activeSection === 'teste' && (
        <QuizView key={quizSessionKey} onNavigate={navigateTo} />
      )}

      <FloatingTopButton />
    </div>
  );
}
