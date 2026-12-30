import { useEffect, useRef, useState } from 'react';
import { hyphenateRomanianDom } from './utils/hyphenateRo';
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
import { GamesView } from './components/GamesView';
import { AccessGate } from './components/AccessGate';
import { FloatingTopButton } from './components/FloatingTopButton';
import { ForestCrittersOverlay } from './components/ForestCrittersOverlay';

const THEME_STORAGE_KEY = 'riga-crypto-theme';
const ACCESS_SESSION_KEY = 'riga-crypto-unlocked';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('coperta');
  const [navTarget, setNavTarget] = useState<NavTarget | null>(null);
  const [navNonce, setNavNonce] = useState(0);
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const [isInsideGame, setIsInsideGame] = useState(false);
  const [joacaHomeNonce, setJoacaHomeNonce] = useState(0);
  const appRef = useRef<HTMLDivElement | null>(null);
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

  // Apply Romanian soft-hyphenation across all justified prose and card text nodes
  useEffect(() => {
    if (!isUnlocked) return;
    const root = appRef.current;
    if (!root) return;

    hyphenateRomanianDom(root);
    const observer = new MutationObserver(() => {
      hyphenateRomanianDom(root);
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [isUnlocked, activeSection]);

  // Jump immediately (no scrolling animation) to the active section's title when a nav button is pressed
  useEffect(() => {
    if (!isUnlocked || navNonce === 0 || navTarget) return;

    const rafId = window.requestAnimationFrame(() => {
      if (activeSection === 'coperta') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
      const titleEl = document.querySelector<HTMLElement>('article header h1');
      const barEl = document.querySelector<HTMLElement>('.sticky.top-0');
      if (titleEl) {
        const barHeight = barEl?.getBoundingClientRect().height ?? 52;
        const targetTop =
          titleEl.getBoundingClientRect().top + window.scrollY - barHeight - 12;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'instant' as ScrollBehavior,
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [isUnlocked, activeSection, navNonce, navTarget]);

  const navigateTo = (section: SectionId, target?: Omit<NavTarget, 'key'>) => {
    if (section === 'teste') {
      setQuizSessionKey((k) => k + 1);
    }
    if (section !== 'joaca') {
      setIsInsideGame(false);
    }
    setActiveSection(section);
    if (target) {
      setNavTarget({ ...target, section, key: Date.now() });
    } else {
      setNavTarget(null);
      setNavNonce((n) => n + 1);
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
      ref={appRef}
      className={`min-h-screen paper-canvas protected-content text-[var(--ink)] transition-colors ${
        isProjection ? 'projection-mode' : ''
      }`}
    >
      <UtilityBar
        activeSection={activeSection}
        isInsideGame={activeSection === 'joaca' && isInsideGame}
        isDark={isDark}
        isProjection={isProjection}
        onToggleDark={() => setIsDark((d) => !d)}
        onToggleProjection={handleToggleProjection}
        onNavigate={navigateTo}
        onRequestJoacaHome={() => setJoacaHomeNonce((n) => n + 1)}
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
      {activeSection === 'joaca' && (
        <GamesView
          onNavigate={navigateTo}
          onInsideGameChange={setIsInsideGame}
          joacaHomeNonce={joacaHomeNonce}
        />
      )}

      <ForestCrittersOverlay />
      <FloatingTopButton alwaysVisible={activeSection === 'teste'} />
    </div>
  );
}
