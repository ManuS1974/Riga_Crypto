import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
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
  onNavigate: (section: SectionId, target?: Omit<NavTarget, 'key'>) => void;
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

export function QuizView({ onNavigate }: QuizViewProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => generateQuizSet());
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [limitNoticeId, setLimitNoticeId] = useState<string | null>(null);
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [finishReason, setFinishReason] = useState<FinishReason>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    estimateQuizTime(questions).minutes * 60
  );
  const [pendingExitTarget, setPendingExitTarget] = useState<SectionId | null>(null);
  const [bucketCursor, setBucketCursor] = useState<Record<ResultBucket, number>>({
    max: 0,
    partial: 0,
    zero: 0,
  });

  const resultsRef = useRef<HTMLDivElement | null>(null);
  const endAtRef = useRef<number | null>(null);
  const finishedGuardRef = useRef(false);

  const timeEstimate = useMemo(() => estimateQuizTime(questions), [questions]);
  const answeredCount = questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length;

  const finalizeTest = useCallback((reason: Exclude<FinishReason, null>) => {
    if (finishedGuardRef.current) return;
    finishedGuardRef.current = true;
    endAtRef.current = null;
    setFinishReason(reason);
    setPhase('finished');
    if (reason === 'timeout') setRemainingSeconds(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }, []);

  useEffect(() => {
    if (phase !== 'active') return;
    if (endAtRef.current === null) {
      endAtRef.current = Date.now() + timeEstimate.minutes * 60 * 1000;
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
    setRemainingSeconds(timeEstimate.minutes * 60);
    endAtRef.current = Date.now() + timeEstimate.minutes * 60 * 1000;
    setPhase('active');
    window.requestAnimationFrame(scrollToQuizTitle);
  };

  const handleRegenerate = () => {
    const nextQuestions = generateQuizSet();
    const nextEstimate = estimateQuizTime(nextQuestions);
    finishedGuardRef.current = false;
    endAtRef.current = null;
    setQuestions(nextQuestions);
    setAnswers({});
    setLimitNoticeId(null);
    setFinishReason(null);
    setPendingExitTarget(null);
    setBucketCursor({ max: 0, partial: 0, zero: 0 });
    setRemainingSeconds(nextEstimate.minutes * 60);
    setPhase('intro');
    window.requestAnimationFrame(scrollToQuizTitle);
  };

  const toggleOption = (qId: string, optionIdx: number) => {
    if (phase !== 'active') return;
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

  const handleRequestExit = (targetSection: SectionId) => {
    setPendingExitTarget(targetSection);
  };

  const handleConfirmExit = () => {
    const target = pendingExitTarget ?? 'coperta';
    finishedGuardRef.current = true;
    endAtRef.current = null;
    setPendingExitTarget(null);
    onNavigate(target);
  };

  const itemResults = useMemo(
    () =>
      questions.map((q) => {
        const selected = answers[q.id] ?? [];
        return { q, selected, points: scoreQuizItem(q, selected) };
      }),
    [questions, answers]
  );

  const itemsScore = Number(itemResults.reduce((acc, r) => acc + r.points, 0).toFixed(2));
  const totalScore = Number((itemsScore + QUIZ_OFFICE_POINTS).toFixed(2));
  const finalGrade = Number((totalScore / 10).toFixed(2));

  const bucketItems = useMemo(
    () => ({
      max: itemResults.filter((r) => r.points === QUIZ_ITEM_MAX_POINTS).map((r) => r.q.id),
      partial: itemResults
        .filter((r) => r.points > 0 && r.points < QUIZ_ITEM_MAX_POINTS)
        .map((r) => r.q.id),
      zero: itemResults.filter((r) => r.points === 0).map((r) => r.q.id),
    }),
    [itemResults]
  );

  const partialEligibleTotal = useMemo(
    () => questions.filter((q) => q.correctIndices.length > 1).length,
    [questions]
  );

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
    <div className="min-h-[calc(100vh-3.25rem)] flex flex-col">
      {phase === 'active' && (
        <div
          role="timer"
          aria-live="off"
          aria-label={`Timp rămas: ${formatTimer(remainingSeconds)}`}
          className={`fixed top-15 right-3 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-md backdrop-blur-xs transition-colors ${
            isLowTime
              ? 'border-[var(--poem-red)] bg-[#fef2f2] text-[var(--poem-red)] dark:bg-[#3b1518] dark:text-[#f87171]'
              : 'border-[#7a2e28]/60 bg-[#fdfbf7]/95 text-[#111111]'
          }`}
        >
          <span className="unified-text font-bold tabular-nums leading-none">
            {formatTimer(remainingSeconds)}
          </span>
          <button
            type="button"
            onClick={() => finalizeTest('stopped')}
            aria-label="Oprește testul și calculează rezultatul"
            title="Oprește testul"
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              isLowTime
                ? 'border-[var(--poem-red)] text-[var(--poem-red)] hover:bg-[#fee2e2] dark:text-[#f87171] dark:hover:bg-[#571d22]'
                : 'border-[#7a2e28]/50 text-[#111111] hover:bg-[#f4e2e0]'
            }`}
          >
            <span className="text-[0.8rem] leading-none select-none" aria-hidden="true">■</span>
          </button>
        </div>
      )}

      <main className="flex-1 mx-auto w-full max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
        <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
          <header className="text-center">
            <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
              <button
                type="button"
                onClick={() => handleRequestExit('introducere')}
                title="Deschide secțiunea Introducere"
                aria-label="Teste-grilă — revino la secțiunea Introducere"
                className="hover:text-[var(--accent)] hover:underline decoration-[var(--accent)]/50 underline-offset-4 transition-colors cursor-pointer"
              >
                Teste-grilă
              </button>
            </h1>
          </header>

          {phase === 'intro' && (
            <section
              aria-label="Instrucțiuni și pornire test"
              className="mt-6 mx-auto max-w-3xl rounded-xl border border-[var(--rule)] bg-[var(--surface)]/75 px-5 py-5 sm:px-7 sm:py-6 space-y-4"
            >
              <div className="space-y-2.5 unified-text text-[var(--ink)] text-justify-ro">
                <p>
                  <strong className="text-[var(--accent)]">Cerință:</strong> Testul cuprinde{' '}
                  <strong className="tabular-nums">18 itemi</strong> (9 de lectură/versuri și 9 de
                  teorie/analiză). Bifează varianta sau variantele corecte (maximum 2 din 5).
                </p>
                <p>
                  <strong className="text-[var(--accent)]">Barem:</strong> Punctaj maxim{' '}
                  <strong className="tabular-nums text-[var(--accent-secondary)]">
                    {QUIZ_TOTAL_MAX_POINTS},00 p.
                  </strong>{' '}
                  (<span className="tabular-nums">18 × {formatRo(QUIZ_ITEM_MAX_POINTS)} p. = 90,00 p.</span> +{' '}
                  <span className="tabular-nums">{formatRo(QUIZ_OFFICE_POINTS)} p.</span> din oficiu). La
                  itemii cu două răspunsuri corecte se acordă punctaj parțial:{' '}
                  <strong className="tabular-nums text-[var(--accent-secondary)]">+2,50 p.</strong> pentru
                  fiecare alegere corectă și{' '}
                  <strong className="tabular-nums text-[var(--accent)]">-2,50 p.</strong> pentru fiecare
                  alegere greșită (minim 0 p.). Nota finală = (punctaj itemi +{' '}
                  <span className="tabular-nums">10</span>) / <span className="tabular-nums">10</span>.
                </p>
                <p>
                  <strong className="text-[var(--accent)]">Desfășurare:</strong> Cronometrul pornește la
                  apăsarea butonului de mai jos; în ultimele 5 minute devine roșu. Testul se încheie și se
                  notează automat la expirarea timpului, la apăsarea simbolului{' '}
                  <strong className="font-bold">■</strong> de pe cronometru sau a butonului „Punctaj final și
                  explicații”. Părăsirea paginii pierde punctajul și restartează cu alt test.
                </p>
              </div>

              <div className="rounded-lg border border-[var(--accent)]/35 bg-[var(--surface-elevated)] px-4 py-3 text-center unified-text text-[var(--ink)]">
                <span>Timp maxim estimat pentru acest test: </span>
                <strong className="tabular-nums text-[var(--accent)]">
                  {timeEstimate.minutes} minute
                </strong>
                <span className="block text-[0.84rem] italic text-[var(--ink-muted)] mt-0.5">
                  Calculat dinamic pentru lectura enunțurilor, gândire și reacție, bifare și răzgândire.
                </span>
              </div>

              <div className="pt-1 flex justify-center">
                <button
                  type="button"
                  onClick={handleStartTest}
                  className="inline-flex items-center justify-center rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-7 py-2.5 text-[0.94rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Începe testul
                </button>
              </div>
            </section>
          )}

          {phase === 'active' && (
            <>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--rule)] py-2.5 unified-text text-[var(--ink-muted)]">
                <span className="tabular-nums">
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
                  return (
                    <fieldset
                      key={q.id}
                      className="border-t border-[var(--rule)] pt-5 first:border-t-0 first:pt-0"
                    >
                      <legend className="w-full">
                        <p className="unified-text font-semibold text-[var(--ink)] text-justify-ro">
                          <span className="text-[var(--accent)] tabular-nums mr-2">
                            {index + 1}.
                          </span>
                          {q.question}
                        </p>
                      </legend>

                      <div className="mt-3 space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const checked = selected.includes(optIdx);
                          return (
                            <label
                              key={optIdx}
                              className={`flex items-start gap-3 rounded-lg border px-4 py-2 cursor-pointer transition-colors ${
                                checked
                                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]/55 text-[var(--ink)]'
                                  : 'border-[var(--rule)] bg-[var(--canvas)]/70 text-[var(--ink)] hover:border-[var(--ink-muted)]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleOption(q.id, optIdx)}
                                className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--accent)] cursor-pointer"
                              />
                              <span className="unified-text text-justify-ro">
                                <strong className="mr-2 text-[var(--accent)]">
                                  {OPTION_LETTERS[optIdx]})
                                </strong>
                                {opt}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {limitNoticeId === q.id && (
                        <p className="mt-2 flex items-center gap-1.5 unified-text text-[var(--accent)]">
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
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-4 py-2 text-[0.88rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Alt test</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {phase === 'finished' && (
            <div ref={resultsRef} className="mt-6 space-y-9 scroll-mt-20">
              <section
                aria-label="Rezultatul final al testului"
                className="rounded-xl border border-[#2563eb] bg-[#1e40af] dark:bg-[#172554] px-5 py-7 sm:px-8 text-center text-white shadow-sm space-y-5"
              >
                <div className="space-y-1.5">
                  <div className="unified-text font-semibold text-[#dbeafe]">
                    Rezultat final
                  </div>
                  {finishReason === 'timeout' && (
                    <p className="unified-text italic text-[#fde68a]">
                      Timpul alocat a expirat — rezultatul a fost calculat automat.
                    </p>
                  )}
                  {finishReason === 'stopped' && (
                    <p className="unified-text italic text-[#bfdbfe]">
                      Test oprit din cronometru — rezultatul a fost calculat pentru răspunsurile date până în acest moment.
                    </p>
                  )}
                  <div className="text-3xl sm:text-4xl font-bold tabular-nums text-white">
                    {formatRo(totalScore)} / {QUIZ_TOTAL_MAX_POINTS},00 p.
                  </div>
                  <p className="unified-text text-[#e0e7ff]">
                    Punctaj itemi:{' '}
                    <strong className="tabular-nums text-white">
                      {formatRo(itemsScore)} p.
                    </strong>{' '}
                    + din oficiu:{' '}
                    <strong className="tabular-nums text-white">
                      {formatRo(QUIZ_OFFICE_POINTS)} p.
                    </strong>
                  </p>

                  <div className="pt-1.5">
                    <span className="inline-block rounded-lg bg-white/95 px-5 py-1.5 text-2xl sm:text-3xl font-bold tabular-nums text-[#dc2626] shadow-xs">
                      Nota: {formatRo(finalGrade)}
                    </span>
                  </div>
                </div>

                <div className="mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <button
                    type="button"
                    disabled={bucketItems.max.length === 0}
                    onClick={() => jumpToBucketItem('max')}
                    title={
                      bucketItems.max.length > 0
                        ? 'Sari pe rând la itemii cu punctaj maxim'
                        : 'Nu există itemi în această categorie'
                    }
                    className={`rounded-lg border border-[#bfdbfe] bg-white px-4 py-3 text-center text-[#111111] shadow-xs transition-all ${
                      bucketItems.max.length > 0
                        ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                        : 'opacity-75 cursor-default'
                    }`}
                  >
                    <div className="text-[0.84rem] font-bold text-[#15803d]">Punctaj maxim</div>
                    <div className="mt-0.5 text-2xl font-bold tabular-nums text-[#111111]">
                      {bucketItems.max.length}/{questions.length}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={bucketItems.partial.length === 0}
                    onClick={() => jumpToBucketItem('partial')}
                    title={
                      bucketItems.partial.length > 0
                        ? 'Sari pe rând la itemii cu punctaj parțial'
                        : 'Nu există itemi în această categorie'
                    }
                    className={`rounded-lg border border-[#bfdbfe] bg-white px-4 py-3 text-center text-[#111111] shadow-xs transition-all ${
                      bucketItems.partial.length > 0
                        ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                        : 'opacity-75 cursor-default'
                    }`}
                  >
                    <div className="text-[0.84rem] font-bold text-[#92400e]">Punctaj parțial</div>
                    <div className="mt-0.5 text-2xl font-bold tabular-nums text-[#111111]">
                      {bucketItems.partial.length}/{partialEligibleTotal}
                    </div>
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
                    className={`rounded-lg border border-[#bfdbfe] bg-white px-4 py-3 text-center text-[#111111] shadow-xs transition-all ${
                      bucketItems.zero.length > 0
                        ? 'hover:bg-[#eff6ff] hover:border-[#60a5fa] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                        : 'opacity-75 cursor-default'
                    }`}
                  >
                    <div className="text-[0.84rem] font-bold text-[#b91c1c]">Itemi complet greșiți / 0 p.</div>
                    <div className="mt-0.5 text-2xl font-bold tabular-nums text-[#111111]">
                      {bucketItems.zero.length}/{questions.length}
                    </div>
                  </button>
                </div>

                <div className="pt-1 flex justify-center">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#93c5fd] bg-white px-4 py-2 text-[0.88rem] font-bold text-[#111111] hover:bg-[#eff6ff] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Alt test</span>
                  </button>
                </div>
              </section>

              <section aria-label="Feedback individual pentru fiecare item" className="space-y-5">
                <h2 className="unified-text font-bold text-[var(--ink)] border-b border-[var(--rule)] pb-2">
                  Feedback individual
                </h2>

                {itemResults.map(({ q, selected, points }, index) => {
                  const isFull = points === QUIZ_ITEM_MAX_POINTS;
                  const isPartial = points > 0 && points < QUIZ_ITEM_MAX_POINTS;

                  return (
                    <div
                      key={q.id}
                      id={`quiz-result-${q.id}`}
                      className="scroll-mt-24 rounded-lg border border-[var(--rule)] bg-[var(--canvas)]/70 px-5 py-4 space-y-2.5 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="unified-text font-semibold text-[var(--ink-muted)] tabular-nums">
                          Itemul {index + 1}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 unified-text font-semibold tabular-nums ${
                            isFull
                              ? 'text-[#15803d] dark:text-[#4ade80]'
                              : isPartial
                              ? 'text-[var(--gold)]'
                              : 'text-[var(--accent)]'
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

                      <p className="unified-text font-semibold text-[var(--ink)] text-justify-ro">
                        {q.question}
                      </p>

                      <div className="space-y-1.5 unified-text">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = selected.includes(optIdx);
                          const isCorrect = q.correctIndices.includes(optIdx);
                          const linkTarget = q.correctLinks[optIdx];

                          let marker = '—';
                          let tone = 'text-[var(--ink-muted)]';
                          if (isCorrect) {
                            marker = isSelected ? '✓' : '○';
                            tone = 'text-[#15803d] dark:text-[#4ade80]';
                          } else if (isSelected) {
                            marker = '✕';
                            tone = 'text-[var(--accent)]';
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
                                    onClick={() => onNavigate(linkTarget.section, linkTarget)}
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
                                  <span className="ml-2 font-normal text-[#15803d]/85 dark:text-[#4ade80]/85">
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
                        <p className="unified-text italic text-[var(--accent)]">
                          Nu a fost selectată nicio variantă pentru acest item.
                        </p>
                      )}

                      <div className="pt-2 border-t border-[var(--rule)] editorial-prose text-[var(--ink-muted)]">
                        <p>{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          )}

          <SectionFooter plates={[FOOTER_PLATES.dual, FOOTER_PLATES.geometry]} />
        </article>
      </main>

      <div className="sticky bottom-0 z-40 border-t border-[var(--rule)] bg-[var(--canvas)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 sm:px-5 projection-container">
          <button
            type="button"
            onClick={() => handleRequestExit('coperta')}
            aria-label="Spre lecții"
            title="Spre lecții"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#7a2e28]/70 bg-[#fdfbf7]/95 px-3.5 text-[0.84rem] font-bold text-[#111111] shadow-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Spre lecții</span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Sus"
            title="Sus"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#7a2e28]/70 bg-[#fdfbf7]/95 px-3.5 text-[0.84rem] font-bold text-[#111111] shadow-xs hover:bg-[#f4e2e0] hover:border-[#7a2e28] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Sus</span>
          </button>
        </div>
      </div>

      {pendingExitTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-quiz-warning-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-xl border border-[var(--accent)] bg-[var(--surface-elevated)] p-6 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 text-[var(--poem-red)] mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 id="exit-quiz-warning-title" className="section-artistic-title text-xl text-[var(--ink)]">
                  Atenție — părăsiți secțiunea Teste?
                </h2>
                <p className="unified-text text-justify-ro text-[var(--ink-muted)]">
                  Dacă părăsiți această pagină și mergeți spre lecții, punctajul și răspunsurile din test se vor pierde, iar la revenire va trebui să reîncepeți cu alt test.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[var(--rule)]">
              <button
                type="button"
                onClick={() => setPendingExitTarget(null)}
                className="rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                Rămân la test
              </button>
              <button
                type="button"
                onClick={handleConfirmExit}
                className="rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
              >
                Confirmă și mergi la lecții
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
