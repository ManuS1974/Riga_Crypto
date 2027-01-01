import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { hyphenateRomanianDom } from './utils/hyphenateRo';
import { DictionaryCategory, NavTarget, SectionId } from './types';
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
import { BackTargetKind, FloatingBackButton } from './components/FloatingBackButton';
import { VerticalNavEdges } from './components/VerticalNavEdges';
import { ForestCrittersOverlay } from './components/ForestCrittersOverlay';

const THEME_STORAGE_KEY = 'riga-crypto-theme';
const ACCESS_SESSION_KEY = 'riga-crypto-unlocked';

const ANALYSIS_SUB_SECTIONS: SectionId[] = [
  'crt-lit-general',
  'crt-lit-arg',
  'structura',
  'titlul',
  'tema',
  'limbaj',
  'opozitii',
  'recurenta',
  'opinii',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('coperta');
  const [navTarget, setNavTarget] = useState<NavTarget | null>(null);
  const [navNonce, setNavNonce] = useState(0);
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const [quizMounted, setQuizMounted] = useState(false);
  const [quizReturnItemId, setQuizReturnItemId] = useState<string | null>(null);
  const [pendingExit, setPendingExit] = useState<{
    mode: 'teste' | 'joaca';
    targetSection: SectionId;
  } | null>(null);
  const [isInsideGame, setIsInsideGame] = useState(false);
  const [joacaHomeNonce, setJoacaHomeNonce] = useState(0);
  const [dictReturnScroll, setDictReturnScroll] = useState<number | null>(null);
  const [dictionaryCategory, setDictionaryCategory] = useState<DictionaryCategory>(
    'arhaisme și regionalisme'
  );
  const [restoreNonce, setRestoreNonce] = useState(0);
  const pendingRestoreScrollRef = useRef<number | null>(null);
  const skipNextTopScrollRef = useRef(false);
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

  const isFeedbackReturnMode = quizReturnItemId !== null && activeSection !== 'teste';
  const showVerticalEdges = activeSection === 'teste' || activeSection === 'joaca';

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in sandboxed iframes
    }
  }, [isDark]);

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) setIsProjection(false);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

    const handleContextMenu = (e: MouseEvent) => {
      if (!isEditable(e.target)) e.preventDefault();
    };
    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditable(e.target)) e.preventDefault();
    };
    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault();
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

  useEffect(() => {
    if (!isUnlocked || navNonce === 0 || navTarget || pendingRestoreScrollRef.current !== null) {
      return;
    }
    if (skipNextTopScrollRef.current) {
      skipNextTopScrollRef.current = false;
      return;
    }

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

  useEffect(() => {
    if (!isUnlocked || pendingRestoreScrollRef.current === null) return;
    const targetY = pendingRestoreScrollRef.current;
    pendingRestoreScrollRef.current = null;

    const applyScroll = () => {
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    };
    const rafId = window.requestAnimationFrame(() => {
      applyScroll();
      window.requestAnimationFrame(applyScroll);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [isUnlocked, activeSection, restoreNonce]);

  const navigateTo = (section: SectionId, target?: Omit<NavTarget, 'key'>) => {
    if (activeSection === 'dictionar' && target && section !== 'dictionar') {
      setDictReturnScroll(window.scrollY);
    } else {
      setDictReturnScroll(null);
    }

    pendingRestoreScrollRef.current = null;
    if (section === 'teste') {
      setQuizReturnItemId(null);
      setQuizMounted(true);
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

  const backTarget: BackTargetKind | null =
    activeSection === 'coperta'
      ? null
      : isFeedbackReturnMode
      ? 'feedback'
      : dictReturnScroll !== null
      ? 'dictionar'
      : ANALYSIS_SUB_SECTIONS.includes(activeSection)
      ? 'analiza'
      : 'coperta';

  const handleOpenFeedbackLink = (
    section: SectionId,
    target: Omit<NavTarget, 'key'>,
    itemId: string
  ) => {
    setQuizReturnItemId(itemId);
    setQuizMounted(true);
    setActiveSection(section);
    setNavTarget({ ...target, section, key: Date.now() });
  };

  const handleReturnToQuiz = () => {
    const targetItemId = quizReturnItemId;
    skipNextTopScrollRef.current = true;
    setQuizReturnItemId(null);
    setNavTarget(null);
    setActiveSection('teste');

    if (targetItemId) {
      const scrollToResult = () => {
        const el = document.getElementById(`quiz-result-${targetItemId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.remove('jump-highlight');
          void el.offsetWidth;
          el.classList.add('jump-highlight');
          window.setTimeout(() => el.classList.remove('jump-highlight'), 2500);
        }
      };
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToResult);
      });
    }
  };

  const handleFloatingBack = () => {
    if (isFeedbackReturnMode) {
      handleReturnToQuiz();
      return;
    }
    if (dictReturnScroll !== null) {
      const y = dictReturnScroll;
      setDictReturnScroll(null);
      pendingRestoreScrollRef.current = y;
      setNavTarget(null);
      setActiveSection('dictionar');
      setRestoreNonce((n) => n + 1);
      return;
    }
    if (ANALYSIS_SUB_SECTIONS.includes(activeSection)) {
      navigateTo('analiza');
      return;
    }
    navigateTo('coperta');
  };

  const handleRequestLessonsExit = () => {
    if (activeSection === 'joaca') {
      setPendingExit({ mode: 'joaca', targetSection: 'coperta' });
      return;
    }
    setPendingExit({ mode: 'teste', targetSection: 'coperta' });
  };

  const handleRequestQuizExit = (targetSection: SectionId) => {
    setPendingExit({ mode: 'teste', targetSection });
  };

  const handleConfirmExit = () => {
    if (!pendingExit) return;
    const { mode, targetSection } = pendingExit;
    setPendingExit(null);

    if (mode === 'joaca') {
      setIsInsideGame(false);
    } else {
      setQuizReturnItemId(null);
      setQuizMounted(false);
      setQuizSessionKey((k) => k + 1);
    }
    pendingRestoreScrollRef.current = null;
    setDictReturnScroll(null);
    setNavTarget(null);
    setActiveSection(targetSection);
    setNavNonce((n) => n + 1);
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

      {/* Reserved bottom padding when floating edge buttons are active so text is never covered */}
      <div className={showVerticalEdges || backTarget !== null ? 'pb-24' : ''}>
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
          <AnalysisHubView onSelectSubSection={navigateTo} navTarget={navTarget} />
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
          <DictionaryView
            onNavigate={navigateTo}
            activeCategory={dictionaryCategory}
            onCategoryChange={setDictionaryCategory}
          />
        )}

        {/* Quiz stays mounted while hidden during feedback link inspection so corrected state is preserved */}
        {(quizMounted || activeSection === 'teste') && (
          <div className={activeSection === 'teste' ? '' : 'hidden'}>
            <QuizView
              key={quizSessionKey}
              onOpenFeedbackLink={handleOpenFeedbackLink}
              onRequestExit={handleRequestQuizExit}
            />
          </div>
        )}

        {activeSection === 'joaca' && (
          <GamesView
            onInsideGameChange={setIsInsideGame}
            joacaHomeNonce={joacaHomeNonce}
          />
        )}
      </div>

      <ForestCrittersOverlay />

      {showVerticalEdges ? (
        <VerticalNavEdges
          onLessonsClick={handleRequestLessonsExit}
          onRightClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      ) : (
        <>
          <FloatingBackButton
            target={backTarget}
            onBack={handleFloatingBack}
          />
          <FloatingTopButton />
        </>
      )}

      {pendingExit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-exit-warning-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-xl border border-[var(--accent)] bg-[var(--surface-elevated)] p-6 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 text-[var(--poem-red)] mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2
                  id="global-exit-warning-title"
                  className="section-artistic-title text-xl text-[var(--ink)]"
                >
                  {pendingExit.mode === 'joaca'
                    ? 'Atenție — părăsiți secțiunea Joacă?'
                    : 'Atenție — părăsiți secțiunea Teste?'}
                </h2>
                <p className="unified-text text-justify-ro text-[var(--ink-muted)]">
                  {pendingExit.mode === 'joaca'
                    ? 'Dacă părăsiți secțiunea Joacă și reveniți la Copertă, performanța de la jocuri se va pierde, iar la revenire runda va fi restartată.'
                    : 'Dacă părăsiți secțiunea Teste și reveniți la Copertă, punctajul și răspunsurile din test se vor pierde, iar la revenire va trebui să reîncepeți cu alt test.'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[var(--rule)]">
              <button
                type="button"
                onClick={() => setPendingExit(null)}
                className="rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                {pendingExit.mode === 'joaca' ? 'Rămân la jocuri' : 'Rămân la test'}
              </button>
              <button
                type="button"
                onClick={handleConfirmExit}
                className="rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
              >
                Confirmă și revino la Copertă
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
