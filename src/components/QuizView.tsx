import { useState, useRef } from 'react';
import { RotateCcw, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { generateQuizSet, scoreQuizItem } from '../data/quizData';
import { FOOTER_PLATES } from '../data/studyData';
import { QuizQuestion, SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { HairlineOrnament } from './BotanicalIcons';

interface QuizViewProps {
  onNavigate: (section: SectionId) => void;
}

const OPTION_LETTERS = ['a', 'b', 'c', 'd', 'e'] as const;

export function QuizView({ onNavigate }: QuizViewProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => generateQuizSet());
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [limitNoticeId, setLimitNoticeId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const answeredCount = questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length;

  const toggleOption = (qId: string, optionIdx: number) => {
    if (submitted) return;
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

  const handleSubmit = () => {
    setSubmitted(true);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRegenerate = () => {
    setQuestions(generateQuizSet());
    setAnswers({});
    setLimitNoticeId(null);
    setSubmitted(false);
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
  };

  const itemResults = questions.map((q) => {
    const selected = answers[q.id] ?? [];
    const points = scoreQuizItem(q, selected);
    return { q, selected, points };
  });

  const itemsScore = Number(itemResults.reduce((acc, r) => acc + r.points, 0).toFixed(2));
  const totalScore = Number((itemsScore + 1).toFixed(2));

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <header className="text-center">
          <h1 className="section-artistic-title text-3xl sm:text-4xl text-[var(--ink)] projection-scale-title">
            <button
              type="button"
              onClick={() => onNavigate('introducere')}
              title="Deschide secțiunea Introducere"
              aria-label="Teste-grilă — revino la secțiunea Introducere"
              className="hover:text-[var(--accent)] hover:underline decoration-[var(--accent)]/50 underline-offset-4 transition-colors cursor-pointer"
            >
              Teste-grilă
            </button>
          </h1>
          <div className="mt-2 mx-auto max-w-3xl text-justify-ro unified-text text-[var(--ink)]">
            <p>
              Bifează varianta/variantele corecte (max. 2). Punctaj maxim:{' '}
              <strong className="tabular-nums text-[var(--accent-secondary)]">10,00 p.</strong> (18 ×{' '}
              <span className="tabular-nums">0,50 p.</span> + <span className="tabular-nums">1,00 p.</span> din oficiu) · Punctaj parțial (
              <strong className="tabular-nums text-[var(--accent-secondary)]">0,25 p.</strong>) la itemii cu două răspunsuri corecte.
            </p>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--rule)] py-2.5 unified-text text-[var(--ink-muted)]">
          <span className="tabular-nums">
            Răspunși: {answeredCount} / {questions.length}
          </span>
          <button
            type="button"
            onClick={handleRegenerate}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Alt test</span>
          </button>
        </div>

        {!submitted ? (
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
                onClick={handleSubmit}
                className="inline-flex items-center justify-center rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-5 py-2 text-[0.88rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Verifică și afișează rezultatul
              </button>
              <button
                type="button"
                onClick={handleRegenerate}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-4 py-2 text-[0.88rem] font-semibold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Alt test</span>
              </button>
            </div>
          </div>
        ) : (
          <div ref={resultsRef} className="mt-8 space-y-9 scroll-mt-20">
            <section
              aria-label="Rezultatul final al testului"
              className="rounded-xl border border-[var(--accent)] bg-[var(--surface)]/80 px-6 py-7 text-center"
            >
              <div className="unified-text font-semibold text-[var(--ink-muted)]">
                Rezultat final
              </div>
              <div className="mt-2 text-4xl sm:text-5xl font-bold text-[var(--accent)] tabular-nums">
                {totalScore.toFixed(2).replace('.', ',')} / 10,00
              </div>
              <p className="mt-3 unified-text text-[var(--ink)]">
                Punctaj realizat la cei 18 itemi:{' '}
                <strong className="tabular-nums text-[var(--accent-secondary)]">
                  {itemsScore.toFixed(2).replace('.', ',')} p.
                </strong>{' '}
                + punct din oficiu:{' '}
                <strong className="tabular-nums text-[var(--accent-secondary)]">1,00 p.</strong>
              </p>

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={handleRegenerate}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-2 text-[0.88rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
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
                const isFull = points === 0.5;
                const isPartial = points > 0 && points < 0.5;

                return (
                  <div
                    key={q.id}
                    className="rounded-lg border border-[var(--rule)] bg-[var(--canvas)]/70 px-5 py-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="unified-text font-semibold text-[var(--ink-muted)] tabular-nums">
                        Itemul {index + 1}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 unified-text font-semibold tabular-nums ${
                          isFull
                            ? 'text-[var(--accent-secondary)]'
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
                        {points.toFixed(2).replace('.', ',')} p.
                      </span>
                    </div>

                    <p className="unified-text font-semibold text-[var(--ink)] text-justify-ro">
                      {q.question}
                    </p>

                    <div className="space-y-1 unified-text">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selected.includes(optIdx);
                        const isCorrect = q.correctIndices.includes(optIdx);
                        let marker = '—';
                        let tone = 'text-[var(--ink-muted)]';
                        if (isCorrect && isSelected) {
                          marker = '✓';
                          tone = 'text-[var(--accent-secondary)] font-semibold';
                        } else if (isCorrect && !isSelected) {
                          marker = '○';
                          tone = 'text-[var(--accent-secondary)]';
                        } else if (!isCorrect && isSelected) {
                          marker = '✕';
                          tone = 'text-[var(--accent)] line-through';
                        }

                        return (
                          <div key={optIdx} className={`flex items-start gap-2 ${tone}`}>
                            <span className="w-4 shrink-0 text-center" aria-hidden="true">
                              {marker}
                            </span>
                            <span className="text-justify-ro">
                              <strong className="mr-1.5">
                                {OPTION_LETTERS[optIdx]})
                              </strong>
                              {opt}
                              {isCorrect && (
                                <span className="ml-2 not-italic">
                                  (variantă corectă)
                                </span>
                              )}
                              {isSelected && !isCorrect && (
                                <span className="ml-2 not-italic no-underline inline-block">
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
  );
}
