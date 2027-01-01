import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  QUIZ_ITEM_MAX_POINTS,
  QUIZ_OFFICE_POINTS,
  QUIZ_TOTAL_MAX_POINTS,
  estimateQuizTime,
  generateQuizSet,
  scoreQuizItem,
} from '../data/quizData';
import { FOOTER_PLATES } from '../data/studyData';
import { NavTarget, QuizQuestion, SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';

interface QuizViewProps {
  onOpenFeedbackLink: (
    section: SectionId,
    target: Omit<NavTarget, 'key'>,
    itemId: string
  ) => void;
  onRequestExit: (targetSection: SectionId) => void;
}

const OPTION_LETTERS = ['a', 'b', 'c', 'd', 'e'] as const;
const LOW_TIME_SECONDS = 5 * 60;

type QuizPhase = 'intro' | 'active' | 'finished';
type FinishReason = 'manual' | 'stopped' | 'timeout' | null;
type ResultBucket = 'max' | 'partial' | 'zero';

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, Math.ceil(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatRo(value: number): string {
  return value.toFixed(2).replace('.', ',');
}

function scrollToQuizTitle() {
  const titleEl = document.querySelector<HTMLElement>('article header h1');
  const barEl = document.querySelector<HTMLElement>('.sticky.top-0');
  if (titleEl) {
    const top =
      titleEl.getBoundingClientRect().top +
      window.scrollY -
      (barEl?.getBoundingClientRect().height ?? 52) -
      12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' as ScrollBehavior });
  }
}

export function QuizView({
  onOpenFeedbackLink,
  onRequestExit,
}: QuizViewProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => generateQuizSet());
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [lockedIds, setLockedIds] = useState<Record<string, boolean>>({});
  const [limitNoticeId, setLimitNoticeId] = useState<string | null>(null);
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [finishReason, setFinishReason] = useState<FinishReason>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    estimateQuizTime(questions).minutes * 60
  );
  const [bucketCursor, setBucketCursor] = useState<Record<ResultBucket, number>>({
    max: 0,
    partial: 0,
    zero: 0,
  });

  const resultsRef = useRef<HTMLDivElement | null>(null);
  const endAtRef = useRef<number | null>(null);
  const finishedGuardRef = useRef(false);
  const remainingSecondsRef = useRef(remainingSeconds);
  remainingSecondsRef.current = remainingSeconds;

  const timeEstimate = useMemo(() => estimateQuizTime(questions), [questions]);
  const answeredCount = questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length;
  const hasAnyAnswer = answeredCount > 0;
  const isPrematureStop =
    finishReason !== 'timeout' && answeredCount < questions.length;
  const firstUnansweredIndex = useMemo(
    () => questions.findIndex((q) => (answers[q.id]?.length ?? 0) === 0),
    [questions, answers]
  );
  const canResume =
    hasAnyAnswer &&
    finishReason !== 'timeout' &&
    remainingSeconds > 0 &&
    firstUnansweredIndex !== -1;

  const finalizeTest = useCallback((reason: Exclude<FinishReason, null>) => {
    if (finishedGuardRef.current) return;
    finishedGuardRef.current = true;
    if (reason === 'timeout') {
      setRemainingSeconds(0);
    } else if (endAtRef.current !== null) {
      const exactLeft = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setRemainingSeconds(exactLeft);
    }
    endAtRef.current = null;
    setFinishReason(reason);
    setPhase('finished');
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }, []);

  useEffect(() => {
    if (phase !== 'active') return;
    if (endAtRef.current === null) {
      const initialSecs =
        remainingSecondsRef.current > 0
          ? remainingSecondsRef.current
          : timeEstimate.minutes * 60;
      endAtRef.current = Date.now() + initialSecs * 1000;
    }

    const tick = () => {
      if (endAtRef.current === null) return;
      const left = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setRemainingSeconds(left);
      if (left <= 0) finalizeTest('timeout');
    };

    tick();
    const intervalId = window.setInterval(tick, 250);
    return () => window.clearInterval(intervalId);
  }, [phase, timeEstimate.minutes, finalizeTest]);

  const handleStartTest = () => {
    finishedGuardRef.current = false;
    setFinishReason(null);
    setLockedIds({});
    setRemainingSeconds(timeEstimate.minutes * 60);
    endAtRef.current = Date.now() + timeEstimate.minutes * 60 * 1000;
    setPhase('active');
    window.requestAnimationFrame(scrollToQuizTitle);
  };

  const handleResumeTest = () => {
    if (remainingSeconds <= 0 || firstUnansweredIndex === -1) return;
    const targetQuestion = questions[firstUnansweredIndex];
    const nextLocked: Record<string, boolean> = { ...lockedIds };
    questions.forEach((q, idx) => {
      if (idx < firstUnansweredIndex || (answers[q.id]?.length ?? 0) > 0) {
        nextLocked[q.id] = true;
      }
    });

    setLockedIds(nextLocked);
    setLimitNoticeId(null);
    finishedGuardRef.current = false;
    setFinishReason(null);
    endAtRef.current = Date.now() + remainingSeconds * 1000;
    setPhase('active');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`quiz-question-${targetQuestion.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.remove('jump-highlight');
          void el.offsetWidth;
          el.classList.add('jump-highlight');
          window.setTimeout(() => el.classList.remove('jump-highlight'), 2500);
        }
      });
    });
  };

  const handleRegenerate = () => {
    const nextQuestions = generateQuizSet();
    const nextEstimate = estimateQuizTime(nextQuestions);
    finishedGuardRef.current = false;
    endAtRef.current = null;
    setQuestions(nextQuestions);
    setAnswers({});
    setLockedIds({});
    setLimitNoticeId(null);
    setFinishReason(null);
    setBucketCursor({ max: 0, partial: 0, zero: 0 });
    setRemainingSeconds(nextEstimate.minutes * 60);
    setPhase('intro');
    window.requestAnimationFrame(scrollToQuizTitle);
  };

  const toggleOption = (qId: string, optionIdx: number) => {
    if (phase !== 'active' || lockedIds[qId]) return;
    setAnswers((prev) => {
      const current = prev[qId] ?? [];
      if (current.includes(optionIdx)) {
        setLimitNoticeId(null);
        return { ...prev, [qId]: current.filter((i) => i !== optionIdx) };
      }
      if (current.length >= 2) {
        setLimitNoticeId(qId);
        return prev;
      }
      setLimitNoticeId(null);
      return { ...prev, [qId]: [...current, optionIdx].sort((a, b) => a - b) };
    });
  };

  const itemResults = useMemo(
    () =>
      questions.map((q, originalIndex) => {
        const selected = answers[q.id] ?? [];
        return { q, originalIndex, selected, points: scoreQuizItem(q, selected) };
      }),
    [questions, answers]
  );

  const visibleResults = useMemo(
    () =>
      !hasAnyAnswer
        ? []
        : isPrematureStop
        ? itemResults.filter((r) => r.selected.length > 0)
        : itemResults,
    [hasAnyAnswer, isPrematureStop, itemResults]
  );

  const itemsScore = Number(itemResults.reduce((acc, r) => acc + r.points, 0).toFixed(2));
  const totalScore = Number((itemsScore + QUIZ_OFFICE_POINTS).toFixed(2));
  const finalGrade = Number((totalScore / 10).toFixed(2));

  const singleEligibleTotal = useMemo(
    () => visibleResults.filter((r) => r.q.correctIndices.length === 1).length,
    [visibleResults]
  );
  const dualEligibleTotal = useMemo(
    () => visibleResults.filter((r) => r.q.correctIndices.length > 1).length,
    [visibleResults]
  );

  const bucketItems = useMemo(
    () => ({
      max: visibleResults
        .filter((r) => r.q.correctIndices.length === 1 && r.points === QUIZ_ITEM_MAX_POINTS)
        .map((r) => r.q.id),
      partial: visibleResults
        .filter((r) => r.q.correctIndices.length > 1 && r.points > 0)
        .map((r) => r.q.id),
      zero: visibleResults.filter((r) => r.points === 0).map((r) => r.q.id),
    }),
    [visibleResults]
  );

  const dualPerfectCount = useMemo(
    () =>
      visibleResults.filter(
        (r) => r.q.correctIndices.length > 1 && r.points === QUIZ_ITEM_MAX_POINTS
      ).length,
    [visibleResults]
  );
  const dualPartialOnlyCount = bucketItems.partial.length - dualPerfectCount;

  const jumpToBucketItem = (bucket: ResultBucket) => {
    const ids = bucketItems[bucket];
    if (ids.length === 0) return;

    const currentIdx = bucketCursor[bucket] % ids.length;
    const targetId = ids[currentIdx];
    setBucketCursor((prev) => ({ ...prev, [bucket]: (currentIdx + 1) % ids.length }));

    const el = document.getElementById(`quiz-result-${targetId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('jump-highlight');
      void el.offsetWidth;
      el.classList.add('jump-highlight');
      window.setTimeout(() => el.classList.remove('jump-highlight'), 2500);
    }
  };

  const isLowTime = phase === 'active' && remainingSeconds <= LOW_TIME_SECONDS;

  return (
    <main className="mx-auto max-w-6xl py-4 sm:py-6 projection-container">
      {phase === 'active' && (
        <div
          role="timer"
          aria-live="off"
          aria-label={`Timp rămas: ${formatTimer(remainingSeconds)}`}
          className={`fixed top-15 right-9 sm:right-12 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-md backdrop-blur-xs transition-colors ${
            isLowTime
              ? 'border-[var(--poem-red)] bg-[#fef2f2] text-[var(--poem-red)] dark:border-[#f87171] dark:bg-[#451418] dark:text-[#fecaca]'
              : 'border-[#7a2e28]/60 bg-[#fdfbf7]/95 text-[#111111] dark:border-[#94a3b8] dark:bg-[#1e242d]/95 dark:text-[#f8fafc]'
          }`}
        >
          <span className="unified-text font-bold tabular-nums leading-none">
            {formatTimer(remainingSeconds)}
          </span>
          <button
            type="button"
            onClick={() => finalizeTest('stopped')}
            aria-label="Oprește testul pentru bilanț parțial"
            title="Bilanț parțial (poți continua minutele rămase)"
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              isLowTime
                ? 'border-[var(--poem-red)] text-[var(--poem-red)] hover:bg-[#fee2e2] dark:border-[#f87171] dark:text-[#fecaca] dark:hover:bg-[#641d23]'
                : 'border-[#7a2e28]/50 text-[#111111] hover:bg-[#f4e2e0] dark:border-[#94a3b8]/70 dark:text-[#f8fafc] dark:hover:bg-[#334155]'
            }`}
          >
            <span className="text-[0.8rem] leading-none select-none" aria-hidden="true">■</span>
          </button>
        </div>
      )}

      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/95 px-4 py-5 sm:px-8 sm:py-8 dark:border-[#4b5563] dark:bg-[#1b1f26]">
        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] dark:text-[#f6f2ea] projection-scale-title">
            <button
              type="button"
              onClick={() => onRequestExit('introducere')}
              title="Deschide secțiunea Introducere"
              aria-label="Teste-grilă — revino la secțiunea Introducere"
              className="hover:text-[var(--accent)] hover:underline decoration-[var(--accent)]/50 underline-offset-4 transition-colors cursor-pointer"
            >
              Teste-grilă
            </button>
          </h1>
        </header>

        {phase !== 'finished' && (
          <section
            aria-label="Regulile de desfășurare"
            className="mt-4 mx-auto max-w-3xl rounded-lg border border-[var(--rule)] bg-[var(--surface)]/85 px-5 py-4 unified-text text-[var(--ink)] dark:border-[#4e5866] dark:bg-[#232933] dark:text-[#f1ece3] space-y-2.5"
          >
            <div className="font-bold text-[1.04rem] text-[var(--accent)] dark:text-[#f5a89d]">
              Regulile de desfășurare
            </div>
            <div className="space-y-1.5 rounded-md border border-[var(--rule)]/70 bg-[var(--surface-elevated)]/75 px-3.5 py-2.5 dark:border-[#4e5866] dark:bg-[#1a1f27]">
              <div className="font-bold text-[var(--ink)] dark:text-white">
                1. Cerință și barem
              </div>
              <p className="text-justify-ro">
                Testul are <strong className="tabular-nums">18 itemi</strong> (9 de lectură/versuri și
                9 de teorie/analiză); bifează <strong className="font-bold">1 sau 2 variante</strong>{' '}
                corecte din 5. Fiecare item valorează <strong className="tabular-nums">5,00 p.</strong>{' '}
                (la cei cu 2 răspunsuri corecte: <strong className="tabular-nums">+2,50 p.</strong>{' '}
                pentru fiecare alegere corectă și <strong className="tabular-nums">−2,50 p.</strong>{' '}
                pentru fiecare alegere greșită, minim 0 p.) + <strong className="tabular-nums">10,00 p.</strong>{' '}
                din oficiu = <strong className="tabular-nums">100,00 p.</strong> (nota = total / 10).
              </p>
            </div>
            <div className="space-y-1.5 rounded-md border border-[var(--rule)]/70 bg-[var(--surface-elevated)]/75 px-3.5 py-2.5 dark:border-[#4e5866] dark:bg-[#1a1f27]">
              <div className="font-bold text-[var(--ink)] dark:text-white">
                2. Organizare
              </div>
              <p className="text-justify-ro">
                Timp maxim estimat dinamic pentru acest test:{' '}
                <strong className="tabular-nums text-[var(--accent)] dark:text-[#f5a89d]">
                  {timeEstimate.minutes} minute
                </strong>{' '}
                (calculat pentru lectură, gândire, revizuire, răzgândire și verificare; cronometrul devine
                roșu în ultimele 5 minute). Oprirea înainte de expirarea timpului (<strong className="font-bold">■</strong>{' '}
                sau evaluare) afișează <strong className="font-bold">bilanțul parțial</strong>; butonul{' '}
                <strong className="font-bold">Continuă testul</strong> reia minutele rămase sărind direct la
                primul item nebifat, fără modificarea itemilor anteriori, cu renotare la următoarea oprire.
                Părăsirea secțiunii prin „Copertă” anulează testul.
              </p>
            </div>
          </section>
        )}

        {phase === 'intro' && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleStartTest}
              className="inline-flex items-center justify-center rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-7 py-2.5 text-[0.94rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Începe testul
            </button>
          </div>
        )}

        {phase === 'active' && (
          <>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--rule)] dark:border-[#4e5866] py-2.5 unified-text text-[var(--ink-muted)] dark:text-[#e2dbd0]">
              <span className="tabular-nums font-medium">
                Răspunși: {answeredCount} / {questions.length}
              </span>
              <button
                type="button"
                onClick={handleRegenerate}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3.5 py-1.5 text-[0.84rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Alt test</span>
              </button>
            </div>

            <div className="mt-7 space-y-7">
              {questions.map((q, index) => {
                const selected = answers[q.id] ?? [];
                const isLocked = Boolean(lockedIds[q.id]);
                return (
                  <fieldset
                    key={q.id}
                    id={`quiz-question-${q.id}`}
                    className="scroll-mt-28 border-t border-[var(--rule)] dark:border-[#4e5866] pt-5 first:border-t-0 first:pt-0"
                  >
                    <legend className="w-full">
                      <p className="unified-text font-semibold text-[var(--ink)] dark:text-[#f6f2ea] text-justify-ro">
                        <span className="text-[var(--accent)] dark:text-[#f5a89d] tabular-nums mr-2">
                          {index + 1}.
                        </span>
                        {q.question}
                        {isLocked && (
                          <span className="ml-2 inline-block text-[0.78rem] font-normal italic text-[var(--ink-muted)] dark:text-[#cbd5e1]">
                            (răspuns blocat — nu poate fi modificat)
                          </span>
                        )}
                      </p>
                    </legend>

                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const checked = selected.includes(optIdx);
                        return (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-3 rounded-lg border px-4 py-2 transition-colors ${
                              isLocked
                                ? 'cursor-not-allowed opacity-75'
                                : 'cursor-pointer'
                            } ${
                              checked
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)]/70 text-[var(--ink)] ring-1 ring-[var(--accent)]/40 dark:border-[#f5a89d] dark:bg-[#4a2629] dark:text-white dark:ring-[#f5a89d]/60'
                                : isLocked
                                ? 'border-[var(--rule)] bg-[var(--canvas)]/60 text-[var(--ink-muted)] dark:border-[#4e5866] dark:bg-[#151920]/70 dark:text-[#b7b0a5]'
                                : 'border-[var(--rule)] bg-[var(--canvas)]/85 text-[var(--ink)] hover:border-[var(--accent)]/70 dark:border-[#4e5866] dark:bg-[#151920] dark:text-[#f1ece3] dark:hover:border-[#f5a89d]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={isLocked}
                              onChange={() => toggleOption(q.id, optIdx)}
                              className={`mt-1.5 h-4 w-4 shrink-0 accent-[#7a2e28] dark:accent-[#f5a89d] ${
                                isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
                              }`}
                            />
                            <span className="unified-text text-justify-ro">
                              <strong className="mr-2 text-[var(--accent)] dark:text-[#f5a89d]">
                                {OPTION_LETTERS[optIdx]})
                              </strong>
                              {opt}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {limitNoticeId === q.id && (
                      <p className="mt-2 flex items-center gap-1.5 unified-text text-[var(--accent)] dark:text-[#fca5a5]">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Puteți selecta maximum două variante de răspuns pentru un item.</span>
                      </p>
                    )}
                  </fieldset>
                );
              })}

              <HairlineOrnament />

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => finalizeTest('manual')}
                  className="inline-flex items-center justify-center rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-5 py-2 text-[0.88rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Punctaj final și explicații
                </button>
              </div>
            </div>
          </>
        )}

        {phase === 'finished' && (
          <div ref={resultsRef} className="mt-5 space-y-7 scroll-mt-20">
            {!hasAnyAnswer ? (
              <section
                aria-label="Test oprit fără răspunsuri"
                className="mx-auto max-w-xl rounded-lg border border-[#2563eb] bg-[#1e40af] dark:border-[#60a5fa] dark:bg-[#172554] px-4 py-4 text-center text-white shadow-sm space-y-3"
              >
                <div className="space-y-1">
                  <div className="text-[0.95rem] font-bold text-[#dbeafe]">
                    Nu a fost bifat niciun răspuns
                  </div>
                  <p className="text-[0.84rem] text-[#e0e7ff]">
                    Testul s-a oprit fără nicio variantă selectată. Poți genera un nou test pentru a reîncepe.
                  </p>
                </div>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#93c5fd] bg-white px-4 py-1.5 text-[0.84rem] font-bold text-[#111111] hover:bg-[#eff6ff] dark:border-[#60a5fa]/70 dark:bg-[#0f172a] dark:text-[#f8fafc] dark:hover:bg-[#1e293b] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Alt test</span>
                  </button>
                </div>
              </section>
            ) : (
              <>
                <section
                  aria-label="Rezultatul testului"
                  className="mx-auto max-w-2xl rounded-lg border border-[#2563eb] bg-[#1e40af] dark:border-[#60a5fa] dark:bg-[#172554] px-4 py-3.5 sm:px-5 sm:py-4 text-center text-white shadow-sm space-y-2.5"
                >
                  <div className="space-y-1">
                    <div className="text-[0.86rem] font-semibold text-[#dbeafe]">
                      {canResume ? 'Bilanț parțial' : 'Rezultat final'}
                    </div>
                    {finishReason === 'timeout' && (
                      <p className="text-[0.8rem] italic text-[#fde68a]">
                        Timpul alocat a expirat — rezultatul final a fost calculat automat.
                      </p>
                    )}
                    {canResume && (
                      <p className="text-[0.8rem] italic text-[#bfdbfe] leading-snug">
                        Oprit înainte de termen ({answeredCount}/{questions.length} itemi rezolvați) · mai ai{' '}
                        <strong className="not-italic tabular-nums text-white">
                          {formatTimer(remainingSeconds)}
                        </strong>{' '}
                        pentru a continua de la itemul {firstUnansweredIndex + 1} (fără modificarea itemilor anteriori).
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pt-0.5">
                      <span className="text-xl sm:text-2xl font-bold tabular-nums text-white">
                        {formatRo(totalScore)} / {QUIZ_TOTAL_MAX_POINTS},00 p.
                      </span>
                      <span className="inline-block rounded-md bg-white/95 px-3 py-0.5 text-lg sm:text-xl font-bold tabular-nums text-[#dc2626] dark:bg-[#0f172a] dark:text-[#fca5a5] dark:border dark:border-[#f87171]/60 shadow-xs">
                        Nota: {formatRo(finalGrade)}
                      </span>
                    </div>

                    <p className="text-[0.78rem] text-[#e0e7ff]">
                      Itemi:{' '}
                      <strong className="tabular-nums text-white">
                        {formatRo(itemsScore)} p.
                      </strong>{' '}
                      + oficiu:{' '}
                      <strong className="tabular-nums text-white">
                        {formatRo(QUIZ_OFFICE_POINTS)} p.
                      </strong>
                    </p>
                  </div>

                  <div className="mx-auto max-w-xl grid grid-cols-3 gap-2 pt-0.5">
                    <button
                      type="button"
                      disabled={bucketItems.max.length === 0}
                      onClick={() => jumpToBucketItem('max')}
                      title={
                        bucketItems.max.length > 0
                          ? 'Sari pe rând la itemii cu un singur răspuns corect rezolvați cu punctaj maxim'
                          : 'Nu există itemi în această categorie'
                      }
                      className={`rounded-md border border-[#bfdbfe] bg-white px-2 py-1.5 text-center text-[#111111] dark:border-[#60a5fa]/60 dark:bg-[#0f172a] dark:text-[#f8fafc] shadow-xs transition-all ${
                        bucketItems.max.length > 0
                          ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] dark:hover:bg-[#1e293b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                          : 'opacity-75 cursor-default'
                      }`}
                    >
                      <div className="text-[0.74rem] font-bold leading-tight text-[#15803d] dark:text-[#4ade80]">
                        Punctaj maxim
                      </div>
                      <div className="text-[0.68rem] text-[#585249] dark:text-[#cbd5e1]">răspuns unic</div>
                      <div className="text-base sm:text-lg font-bold tabular-nums leading-tight text-[#111111] dark:text-white">
                        {bucketItems.max.length}/{singleEligibleTotal}
                      </div>
                    </button>

                    <button
                      type="button"
                      disabled={bucketItems.partial.length === 0}
                      onClick={() => jumpToBucketItem('partial')}
                      title={
                        bucketItems.partial.length > 0
                          ? 'Sari pe rând la itemii cu două răspunsuri corecte care au primit punctaj'
                          : 'Nu există itemi în această categorie'
                      }
                      className={`rounded-md border border-[#bfdbfe] bg-white px-2 py-1.5 text-center text-[#111111] dark:border-[#60a5fa]/60 dark:bg-[#0f172a] dark:text-[#f8fafc] shadow-xs transition-all ${
                        bucketItems.partial.length > 0
                          ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] dark:hover:bg-[#1e293b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                          : 'opacity-75 cursor-default'
                      }`}
                    >
                      <div className="text-[0.74rem] font-bold leading-tight text-[#92400e] dark:text-[#fbbf24]">
                        Punctaj parțial
                      </div>
                      <div className="text-[0.68rem] text-[#585249] dark:text-[#cbd5e1]">2 răspunsuri</div>
                      <div className="text-base sm:text-lg font-bold tabular-nums leading-tight text-[#111111] dark:text-white">
                        {bucketItems.partial.length}/{dualEligibleTotal}
                      </div>
                      {bucketItems.partial.length > 0 && (
                        <div className="text-[0.65rem] text-[#585249] dark:text-[#cbd5e1] tabular-nums leading-tight">
                          {dualPerfectCount} max. · {dualPartialOnlyCount} parț.
                        </div>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={bucketItems.zero.length === 0}
                      onClick={() => jumpToBucketItem('zero')}
                      title={
                        bucketItems.zero.length > 0
                          ? 'Sari pe rând la itemii complet greșiți / 0 p.'
                          : 'Nu există itemi în această categorie'
                      }
                      className={`rounded-md border border-[#bfdbfe] bg-white px-2 py-1.5 text-center text-[#111111] dark:border-[#60a5fa]/60 dark:bg-[#0f172a] dark:text-[#f8fafc] shadow-xs transition-all ${
                        bucketItems.zero.length > 0
                          ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] dark:hover:bg-[#1e293b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                          : 'opacity-75 cursor-default'
                      }`}
                    >
                      <div className="text-[0.74rem] font-bold leading-tight text-[#b91c1c] dark:text-[#f87171]">
                        Greșiți / 0 p.
                      </div>
                      <div className="text-[0.68rem] text-[#585249] dark:text-[#cbd5e1]">
                        {isPrematureStop ? 'din cei făcuți' : 'din total test'}
                      </div>
                      <div className="text-base sm:text-lg font-bold tabular-nums leading-tight text-[#111111] dark:text-white">
                        {bucketItems.zero.length}/{visibleResults.length}
                      </div>
                    </button>
                  </div>

                  <div className="pt-0.5 flex flex-wrap items-center justify-center gap-2.5">
                    {canResume && (
                      <button
                        type="button"
                        onClick={handleResumeTest}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#fde68a] bg-[#fef3c7] px-3.5 py-1.5 text-[0.82rem] font-bold text-[#111111] hover:bg-[#fde68a] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Continuă testul ({formatTimer(remainingSeconds)})</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleRegenerate}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#93c5fd] bg-white px-3.5 py-1.5 text-[0.82rem] font-bold text-[#111111] hover:bg-[#eff6ff] dark:border-[#60a5fa]/70 dark:bg-[#0f172a] dark:text-[#f8fafc] dark:hover:bg-[#1e293b] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Alt test</span>
                    </button>
                  </div>
                </section>

                <section aria-label="Feedback individual pentru fiecare item" className="space-y-4">
                  <h2 className="unified-text font-bold text-[var(--ink)] dark:text-[#f6f2ea] border-b border-[var(--rule)] dark:border-[#4e5866] pb-2">
                    {isPrematureStop
                      ? `Feedback individual (${visibleResults.length} itemi rezolvați)`
                      : 'Feedback individual'}
                  </h2>

                  {visibleResults.map(({ q, originalIndex, selected, points }) => {
                    const isFull = points === QUIZ_ITEM_MAX_POINTS;
                    const isPartial = points > 0 && points < QUIZ_ITEM_MAX_POINTS;

                    return (
                      <div
                        key={q.id}
                        id={`quiz-result-${q.id}`}
                        className="scroll-mt-24 rounded-lg border border-[var(--rule)] bg-[var(--canvas)]/80 px-5 py-4 space-y-2.5 transition-colors dark:border-[#4e5866] dark:bg-[#151920]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="unified-text font-semibold text-[var(--ink-muted)] dark:text-[#d6cfc3] tabular-nums">
                            Itemul {originalIndex + 1}
                          </span>
                      <span
                        className={`inline-flex items-center gap-1.5 unified-text font-semibold tabular-nums ${
                          isFull
                            ? 'text-[#15803d] dark:text-[#4ade80]'
                            : isPartial
                            ? 'text-[var(--gold)]'
                            : 'text-[var(--accent)] dark:text-[#f87171]'
                        }`}
                      >
                        {isFull ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : isPartial ? (
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        {formatRo(points)} p.
                      </span>
                    </div>

                    <p className="unified-text font-semibold text-[var(--ink)] dark:text-[#f6f2ea] text-justify-ro">
                      {q.question}
                    </p>

                    <div className="space-y-1.5 unified-text">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selected.includes(optIdx);
                        const isCorrect = q.correctIndices.includes(optIdx);
                        const linkTarget = q.correctLinks[optIdx];

                        let marker = '—';
                        let tone = 'text-[#4a443c] dark:text-[#ddd6ca]';
                        if (isCorrect) {
                          marker = isSelected ? '✓' : '○';
                          tone = 'text-[#15803d] dark:text-[#4ade80]';
                        } else if (isSelected) {
                          marker = '✕';
                          tone = 'text-[var(--accent)] dark:text-[#fca5a5]';
                        }

                        return (
                          <div key={optIdx} className={`flex items-start gap-2 ${tone}`}>
                            <span className="w-4 shrink-0 text-center" aria-hidden="true">
                              {marker}
                            </span>
                            <span className="text-justify-ro">
                              <strong className="mr-1.5">{OPTION_LETTERS[optIdx]})</strong>
                              {isCorrect && linkTarget ? (
                                <button
                                  type="button"
                                  onClick={() => onOpenFeedbackLink(linkTarget.section, linkTarget, q.id)}
                                  className="inline text-left font-semibold text-[#15803d] dark:text-[#4ade80] underline decoration-[#15803d]/45 dark:decoration-[#4ade80]/50 underline-offset-4 hover:decoration-[#15803d] dark:hover:decoration-[#4ade80] cursor-pointer"
                                >
                                  {opt}
                                </button>
                              ) : (
                                <span className={isSelected && !isCorrect ? 'line-through' : ''}>
                                  {opt}
                                </span>
                              )}
                              {isCorrect && (
                                <span className="ml-2 font-normal text-[#15803d]/85 dark:text-[#86efac]">
                                  (variantă corectă)
                                </span>
                              )}
                              {isSelected && !isCorrect && (
                                <span className="ml-2 no-underline inline-block">
                                  (selecție eronată)
                                </span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {selected.length === 0 && (
                      <p className="unified-text italic text-[var(--accent)] dark:text-[#fca5a5]">
                        Nu a fost selectată nicio variantă pentru acest item.
                      </p>
                    )}

                    <div className="pt-2 border-t border-[var(--rule)] dark:border-[#4e5866] editorial-prose text-[var(--ink)]/90 dark:text-[#ebe5da]">
                      <p>{q.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </section>
              </>
            )}
          </div>
        )}

        <SectionFooter plates={[FOOTER_PLATES.dual, FOOTER_PLATES.geometry]} />
      </article>
    </main>
  );
}
