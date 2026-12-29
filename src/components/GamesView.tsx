import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  Lock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { DICTIONARY_ENTRIES, FOOTER_PLATES } from '../data/studyData';
import {
  CustomsItem,
  CustomsRealm,
  GAMES_META,
  TIMELINE_POOL,
  TIMELINE_SET_PRESETS,
  TimelineEvent,
  VAMA_ITEMS,
  VERSE_CHALLENGES,
  VerseChallenge,
} from '../data/gamesData';
import { DictionaryEntry, GameId, SectionId } from '../types';
import { SectionFooter } from './SectionFooter';
import { MushroomEmblem } from './BotanicalIcons';
import { renderWithRedStanzas } from './HighlightHelpers';
import { FugaCiupercutelorGame } from './FugaGame';

interface GamesViewProps {
  onNavigate: (section: SectionId) => void;
  onInsideGameChange: (insideGame: boolean) => void;
  joacaHomeNonce: number;
}

const BEST_SCORE_STORAGE_KEY = 'riga-crypto-game-best';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadBestScores(): Partial<Record<GameId, number>> {
  try {
    const raw = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveBestScore(gameId: GameId, score: number, prev: Partial<Record<GameId, number>>) {
  const currentBest = prev[gameId] ?? 0;
  if (score <= currentBest) return prev;
  const next = { ...prev, [gameId]: score };
  try {
    localStorage.setItem(BEST_SCORE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage issues in restricted embeds
  }
  return next;
}

function scrollToGamesTitle() {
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

const REALM_LABELS: Record<CustomsRealm, string> = {
  crypto: 'Țara lui Crypto (umbra)',
  enigel: 'Drumul lui Enigel (lumina)',
  rama: 'Rama nunții (menestrelul)',
};

interface FeedbackBanner {
  correct: boolean;
  points: number;
  usedHint: boolean;
  title: string;
  detail: string;
}

function LastFeedbackCard({ feedback }: { feedback: FeedbackBanner }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-lg border px-4 py-3 ${
        feedback.correct
          ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10'
          : 'border-[var(--accent)] bg-[var(--accent-soft)]/60'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 unified-text font-bold ${
            feedback.correct ? 'text-[var(--accent-secondary)]' : 'text-[var(--accent)]'
          }`}
        >
          {feedback.correct ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          {feedback.correct
            ? feedback.usedHint
              ? 'Corect cu indiciu'
              : 'Corect'
            : 'Nu chiar'}
        </span>
        <span className="unified-text font-bold tabular-nums text-[var(--ink)]">
          +{feedback.points} p.
        </span>
      </div>
      <p className="mt-1 unified-text font-semibold text-[var(--ink)]">
        {feedback.title}
      </p>
      <p className="mt-0.5 unified-text text-justify-ro text-[var(--ink-muted)]">
        {renderWithRedStanzas(feedback.detail)}
      </p>
    </div>
  );
}

function RoundSummary({
  score,
  maxScore,
  correctCount,
  totalCount,
  hintsUsed,
  onRestart,
}: {
  score: number;
  maxScore: number;
  correctCount: number;
  totalCount: number;
  hintsUsed: number;
  onRestart: () => void;
}) {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  const verdict =
    ratio >= 0.9
      ? 'Excelent! Cunoști universul baladei în detaliu.'
      : ratio >= 0.65
      ? 'Foarte bine! Mai încearcă o rundă pentru scorul maxim.'
      : 'Bun început! Recitește explicațiile și încearcă un set nou.';

  return (
    <div className="rounded-xl border border-[var(--accent)] bg-[var(--surface)]/80 px-6 py-6 text-center space-y-3">
      <div className="unified-text font-semibold text-[var(--ink-muted)]">
        Final de rundă
      </div>
      <div className="text-4xl font-bold text-[var(--accent)] tabular-nums">
        {score} / {maxScore} p.
      </div>
      <p className="unified-text text-[var(--ink)]">
        Răspunsuri corecte:{' '}
        <strong className="tabular-nums text-[var(--accent-secondary)]">
          {correctCount} / {totalCount}
        </strong>{' '}
        · Indicii folosite: <strong className="tabular-nums">{hintsUsed}</strong>
      </p>
      <p className="unified-text italic text-[var(--ink-muted)]">{verdict}</p>
      <div className="pt-2">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Alt set</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------- Game 1: Vama Ciupercilor Vesele ---------------- */
function VamaGame({
  onFinish,
  onRestart,
}: {
  onFinish: (score: number) => void;
  onRestart: () => void;
}) {
  const items = useMemo<CustomsItem[]>(() => shuffle(VAMA_ITEMS).slice(0, 8), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [done, setDone] = useState(false);

  const current = items[index];

  const handleChoose = (realm: CustomsRealm) => {
    if (done || !current) return;
    const isCorrect = current.realm === realm;
    const pts = isCorrect ? (hintShown ? 5 : 10) : 0;
    const nextScore = score + pts;
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);

    setScore(nextScore);
    setCorrectCount(nextCorrect);
    setFeedback({
      correct: isCorrect,
      points: pts,
      usedHint: hintShown,
      title: `${current.label} → ${REALM_LABELS[current.realm]}`,
      detail: current.explanation,
    });
    setHintShown(false);

    if (index + 1 >= items.length) {
      setDone(true);
      onFinish(nextScore);
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="space-y-4">
      {feedback && <LastFeedbackCard feedback={feedback} />}

      {done ? (
        <RoundSummary
          score={score}
          maxScore={80}
          correctCount={correctCount}
          totalCount={items.length}
          hintsUsed={hintsUsed}
          onRestart={onRestart}
        />
      ) : (
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--canvas)]/75 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 unified-text text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              Proba {index + 1} / {items.length}
            </span>
            <span className="tabular-nums font-bold text-[var(--accent)]">
              Scor: {score} p.
            </span>
          </div>

          <div className="text-center py-3">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)]">
              {current.label}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            {!hintShown ? (
              <button
                type="button"
                onClick={() => {
                  setHintShown(true);
                  setHintsUsed((h) => h + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-1 text-[0.82rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#8c661c]" aria-hidden="true" />
                <span>Indiciu (max. +5 p.)</span>
              </button>
            ) : (
              <p className="rounded-md border border-[var(--gold)]/50 bg-[var(--surface)] px-3.5 py-2 unified-text italic text-[var(--ink)] text-center">
                {renderWithRedStanzas(current.hint)}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(['crypto', 'enigel', 'rama'] as CustomsRealm[]).map((realm) => (
              <button
                key={realm}
                type="button"
                onClick={() => handleChoose(realm)}
                className="rounded-lg border border-[#c9bfb0] bg-[#fdfbf7] px-3.5 py-3 text-[0.88rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] transition-colors cursor-pointer text-center"
              >
                {REALM_LABELS[realm]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 2: Detectivul de Cuvinte Bătrâne ---------------- */
interface DictRoundItem {
  entry: DictionaryEntry;
  options: Array<{ term: string; definition: string }>;
}

function DetectivGame({
  onFinish,
  onRestart,
}: {
  onFinish: (score: number) => void;
  onRestart: () => void;
}) {
  const rounds = useMemo<DictRoundItem[]>(() => {
    const selected = shuffle(DICTIONARY_ENTRIES).slice(0, 8);
    return selected.map((entry) => {
      const sameCat = DICTIONARY_ENTRIES.filter(
        (d) => d.term !== entry.term && d.category === entry.category
      );
      const otherCat = DICTIONARY_ENTRIES.filter(
        (d) => d.term !== entry.term && d.category !== entry.category
      );
      const distractorPool = shuffle(sameCat.length >= 3 ? sameCat : [...sameCat, ...otherCat]);
      const distractors = distractorPool.slice(0, 3).map((d) => ({
        term: d.term,
        definition: d.definition,
      }));
      return {
        entry,
        options: shuffle([{ term: entry.term, definition: entry.definition }, ...distractors]),
      };
    });
  }, []);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [eliminatedTerms, setEliminatedTerms] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [done, setDone] = useState(false);

  const current = rounds[index];
  const hintActive = eliminatedTerms.length > 0;

  const handleUseHint = () => {
    if (hintActive || !current) return;
    const wrong = current.options
      .filter((o) => o.term !== current.entry.term)
      .map((o) => o.term);
    setEliminatedTerms(shuffle(wrong).slice(0, 2));
    setHintsUsed((h) => h + 1);
  };

  const handleChoose = (opt: { term: string; definition: string }) => {
    if (done || !current) return;
    const isCorrect = opt.term === current.entry.term;
    const pts = isCorrect ? (hintActive ? 6 : 10) : 0;
    const nextScore = score + pts;
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);

    setScore(nextScore);
    setCorrectCount(nextCorrect);
    setFeedback({
      correct: isCorrect,
      points: pts,
      usedHint: hintActive,
      title: `„${current.entry.term}” (${current.entry.category})`,
      detail: current.entry.definition,
    });
    setEliminatedTerms([]);

    if (index + 1 >= rounds.length) {
      setDone(true);
      onFinish(nextScore);
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="space-y-4">
      {feedback && <LastFeedbackCard feedback={feedback} />}

      {done ? (
        <RoundSummary
          score={score}
          maxScore={80}
          correctCount={correctCount}
          totalCount={rounds.length}
          hintsUsed={hintsUsed}
          onRestart={onRestart}
        />
      ) : (
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--canvas)]/75 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 unified-text text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              Cuvântul {index + 1} / {rounds.length}
            </span>
            <span className="tabular-nums font-bold text-[var(--accent)]">
              Scor: {score} p.
            </span>
          </div>

          <div className="text-center py-2 space-y-1">
            <p className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
              „{current.entry.term}”
            </p>
            {hintActive && (
              <p className="unified-text italic text-[var(--accent-secondary)]">
                Categorie: {current.entry.category}
              </p>
            )}
          </div>

          <div className="flex justify-center">
            {!hintActive && (
              <button
                type="button"
                onClick={handleUseHint}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-1 text-[0.82rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#8c661c]" aria-hidden="true" />
                <span>Indiciu 50/50 (max. +6 p.)</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {current.options.map((opt) => {
              const hidden = eliminatedTerms.includes(opt.term);
              return (
                <button
                  key={opt.term}
                  type="button"
                  disabled={hidden}
                  onClick={() => handleChoose(opt)}
                  className={`rounded-lg border px-4 py-3 text-left text-[0.88rem] leading-snug transition-colors ${
                    hidden
                      ? 'border-[var(--rule)] bg-[var(--surface)]/30 text-[var(--ink-muted)] line-through opacity-45 cursor-not-allowed'
                      : 'border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] font-bold hover:border-[#7a2e28] hover:bg-[#f4e2e0] cursor-pointer'
                  }`}
                >
                  <span className="text-justify-ro block">{opt.definition}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 3: Ghicitoarea lui Menestrel ---------------- */
function MenestrelGame({
  onFinish,
  onRestart,
}: {
  onFinish: (score: number) => void;
  onRestart: () => void;
}) {
  const items = useMemo<Array<VerseChallenge & { shuffledOptions: string[] }>>(
    () =>
      shuffle(VERSE_CHALLENGES)
        .slice(0, 7)
        .map((c) => ({ ...c, shuffledOptions: shuffle([...c.options]) })),
    []
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [done, setDone] = useState(false);

  const current = items[index];

  const handleChoose = (word: string) => {
    if (done || !current) return;
    const isCorrect = word === current.answer;
    const pts = isCorrect ? (hintShown ? 7 : 12) : 0;
    const nextScore = score + pts;
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);

    setScore(nextScore);
    setCorrectCount(nextCorrect);
    setFeedback({
      correct: isCorrect,
      points: pts,
      usedHint: hintShown,
      title: `Cuvântul lipsă: „${current.answer}” (str. ${current.stanza})`,
      detail: `Versul complet: „${current.fullVerse}”`,
    });
    setHintShown(false);

    if (index + 1 >= items.length) {
      setDone(true);
      onFinish(nextScore);
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="space-y-4">
      {feedback && <LastFeedbackCard feedback={feedback} />}

      {done ? (
        <RoundSummary
          score={score}
          maxScore={84}
          correctCount={correctCount}
          totalCount={items.length}
          hintsUsed={hintsUsed}
          onRestart={onRestart}
        />
      ) : (
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--canvas)]/75 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 unified-text text-[var(--ink-muted)]">
            <span className="tabular-nums font-semibold">
              Ghicitoarea {index + 1} / {items.length}
            </span>
            <span className="tabular-nums font-bold text-[var(--accent)]">
              Scor: {score} p.
            </span>
          </div>

          <div className="text-center py-3 px-2">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)] leading-relaxed">
              {current.before}
              <span className="inline-block min-w-20 border-b-2 border-[var(--poem-red)] mx-1 align-baseline text-[var(--poem-red)]">
                ...
              </span>
              {current.after}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            {!hintShown ? (
              <button
                type="button"
                onClick={() => {
                  setHintShown(true);
                  setHintsUsed((h) => h + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-1 text-[0.82rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5 shrink-0 text-[#8c661c]" aria-hidden="true" />
                <span>Indiciu (max. +7 p.)</span>
              </button>
            ) : (
              <p className="rounded-md border border-[var(--gold)]/50 bg-[var(--surface)] px-3.5 py-2 unified-text italic text-[var(--ink)] text-center">
                {renderWithRedStanzas(`str. ${current.stanza} — ${current.hint}`)}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {current.shuffledOptions.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => handleChoose(word)}
                className="rounded-lg border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-2.5 text-[0.9rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] transition-colors cursor-pointer text-center"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 4: Bâlciul Cronologic ---------------- */
function ChronologicGame({
  seed,
  onFinish,
  onRestart,
}: {
  seed: number;
  onFinish: (score: number) => void;
  onRestart: () => void;
}) {
  const { setTitle, correctOrder, initialOrder } = useMemo(() => {
    const presetIdx = seed % (TIMELINE_SET_PRESETS.length + 1);
    let chosen: TimelineEvent[];
    let title: string;

    if (presetIdx < TIMELINE_SET_PRESETS.length) {
      const preset = TIMELINE_SET_PRESETS[presetIdx];
      title = preset.title;
      chosen = preset.ids
        .map((id) => TIMELINE_POOL.find((e) => e.id === id)!)
        .filter(Boolean)
        .sort((a, b) => a.orderKey - b.orderKey);
    } else {
      title = 'Set mixt — întâmplări din tot poemul';
      chosen = shuffle(TIMELINE_POOL)
        .slice(0, 6)
        .sort((a, b) => a.orderKey - b.orderKey);
    }

    let scrambled = shuffle(chosen);
    // Ensure initial order is not already solved
    if (scrambled.every((item, i) => item.id === chosen[i].id)) {
      scrambled = [...scrambled.slice(1), scrambled[0]];
    }
    return { setTitle: title, correctOrder: chosen, initialOrder: scrambled };
  }, [seed]);

  const [order, setOrder] = useState<TimelineEvent[]>(initialOrder);
  const [lockedIds, setLockedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const hintsUsed = lockedIds.length;

  const moveItem = (idx: number, dir: -1 | 1) => {
    if (checked) return;
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    if (lockedIds.includes(order[idx].id) || lockedIds.includes(order[target].id)) {
      return;
    }
    const next = [...order];
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrder(next);
  };

  const handleUseHint = () => {
    if (checked || hintsUsed >= 2) return;
    // Pick the first misplaced unlocked event and lock it directly into its true slot
    const wrongIdx = order.findIndex(
      (item, i) => item.id !== correctOrder[i].id && !lockedIds.includes(item.id)
    );
    const targetSlot =
      wrongIdx !== -1
        ? wrongIdx
        : order.findIndex((item) => !lockedIds.includes(item.id));
    if (targetSlot === -1) return;

    const correctItem = correctOrder[targetSlot];
    const currentPosOfCorrect = order.findIndex((e) => e.id === correctItem.id);
    if (currentPosOfCorrect === -1) return;

    const next = [...order];
    [next[targetSlot], next[currentPosOfCorrect]] = [
      next[currentPosOfCorrect],
      next[targetSlot],
    ];
    setOrder(next);
    setLockedIds((prev) => [...prev, correctItem.id]);
  };

  const calcScore = () => {
    let total = 0;
    let exactCount = 0;
    order.forEach((item, i) => {
      if (item.id === correctOrder[i].id) {
        exactCount++;
        total += lockedIds.includes(item.id) ? 5 : 10;
      }
    });
    const bonus = exactCount === correctOrder.length && hintsUsed === 0 ? 15 : 0;
    return { total: total + bonus, exactCount, bonus };
  };

  const handleCheck = () => {
    setChecked(true);
    const { total } = calcScore();
    onFinish(total);
  };

  const result = checked ? calcScore() : null;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--rule)] bg-[var(--canvas)]/75 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 unified-text text-[var(--ink-muted)]">
          <span className="font-semibold text-[var(--ink)]">{setTitle}</span>
          <span className="tabular-nums">
            Indicii folosite: {hintsUsed} / 2
          </span>
        </div>

        <ol className="space-y-2.5">
          {order.map((item, idx) => {
            const isLocked = lockedIds.includes(item.id);
            const isRightSpot = checked && item.id === correctOrder[idx].id;
            const isWrongSpot = checked && item.id !== correctOrder[idx].id;

            return (
              <li
                key={item.id}
                className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 transition-colors ${
                  isRightSpot || isLocked
                    ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10'
                    : isWrongSpot
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/55'
                    : 'border-[var(--rule)] bg-[var(--surface)]/50'
                }`}
              >
                <span className="w-6 shrink-0 text-center unified-text font-bold tabular-nums text-[var(--accent)]">
                  {idx + 1}.
                </span>
                <div className="flex-1 min-w-0 unified-text text-[var(--ink)]">
                  <span className="text-justify-ro block">{item.text}</span>
                  {(isLocked || checked) && (
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[0.82rem] font-semibold text-[var(--ink-muted)]">
                      {isLocked && <Lock className="w-3 h-3 text-[var(--accent-secondary)]" aria-hidden="true" />}
                      {renderWithRedStanzas(item.stanzaLabel)}
                      {checked && (
                        <span>
                          {' '}
                          {isRightSpot
                            ? isLocked
                              ? '— fixat cu indiciu (+5 p.)'
                              : '— loc corect (+10 p.)'
                            : '— poziție incorectă (0 p.)'}
                        </span>
                      )}
                    </span>
                  )}
                </div>
                {!checked && (
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={isLocked || idx === 0 || lockedIds.includes(order[idx - 1]?.id)}
                      onClick={() => moveItem(idx, -1)}
                      aria-label={`Mută mai sus evenimentul ${idx + 1}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] hover:border-[#7a2e28] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={
                        isLocked ||
                        idx === order.length - 1 ||
                        lockedIds.includes(order[idx + 1]?.id)
                      }
                      onClick={() => moveItem(idx, 1)}
                      aria-label={`Mută mai jos evenimentul ${idx + 1}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#c9bfb0] bg-[#fdfbf7] text-[#111111] hover:border-[#7a2e28] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {!checked ? (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCheck}
              className="rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-5 py-2 text-[0.88rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
            >
              Verifică ordinea
            </button>
            <button
              type="button"
              disabled={hintsUsed >= 2}
              onClick={handleUseHint}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3.5 py-2 text-[0.84rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#8c661c]" aria-hidden="true" />
              <span>Indiciu (fixează un moment)</span>
            </button>
          </div>
        ) : (
          result && (
            <div className="space-y-4 pt-2 border-t border-[var(--rule)]">
              <div className="rounded-lg border border-[var(--accent)] bg-[var(--surface)]/80 px-5 py-4 text-center space-y-1.5">
                <div className="text-3xl font-bold text-[var(--accent)] tabular-nums">
                  {result.total} / 75 p.
                </div>
                <p className="unified-text text-[var(--ink)]">
                  Evenimente la locul corect:{' '}
                  <strong className="tabular-nums text-[var(--accent-secondary)]">
                    {result.exactCount} / 6
                  </strong>
                  {result.bonus > 0 && ' · Bonus fără indicii: +15 p.!'}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onRestart}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Alt set</span>
                  </button>
                </div>
              </div>

              {result.exactCount < 6 && (
                <div className="space-y-2">
                  <h3 className="unified-text font-bold text-[var(--accent-secondary)]">
                    Ordinea cronologică exactă:
                  </h3>
                  <ol className="space-y-1.5 unified-text text-[var(--ink)] list-decimal pl-5">
                    {correctOrder.map((ev) => (
                      <li key={ev.id} className="text-justify-ro">
                        {ev.text} ({renderWithRedStanzas(ev.stanzaLabel)})
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}

/* ---------------- Main Joacă View ---------------- */
export function GamesView({
  onNavigate,
  onInsideGameChange,
  joacaHomeNonce,
}: GamesViewProps) {
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [roundKey, setRoundKey] = useState(0);
  const [pendingExit, setPendingExit] = useState<'coperta' | 'joaca-start' | null>(null);
  const lastHandledHomeNonce = useRef(joacaHomeNonce);
  const [bestScores, setBestScores] = useState<Partial<Record<GameId, number>>>(() =>
    loadBestScores()
  );

  useEffect(() => {
    onInsideGameChange(selectedGame !== null);
    return () => onInsideGameChange(false);
  }, [selectedGame, onInsideGameChange]);

  useEffect(() => {
    if (joacaHomeNonce === lastHandledHomeNonce.current) return;
    lastHandledHomeNonce.current = joacaHomeNonce;
    if (!selectedGame) return;

    if (gameStarted) {
      setPendingExit('joaca-start');
      return;
    }
    setSelectedGame(null);
    setGameStarted(false);
    setRoundKey(0);
    window.requestAnimationFrame(scrollToGamesTitle);
  }, [joacaHomeNonce, selectedGame, gameStarted]);

  const activeMeta = selectedGame
    ? GAMES_META.find((g) => g.id === selectedGame) ?? null
    : null;
  const otherGames = selectedGame
    ? GAMES_META.filter((g) => g.id !== selectedGame)
    : [];

  const handleSelectGame = (id: GameId) => {
    setSelectedGame(id);
    setGameStarted(false);
    setPendingExit(null);
    window.requestAnimationFrame(scrollToGamesTitle);
  };

  const handleStartOrRegenerate = () => {
    setGameStarted(true);
    setPendingExit(null);
    setRoundKey((k) => k + 1);
  };

  const handleFinishRound = (gameId: GameId, score: number) => {
    setBestScores((prev) => saveBestScore(gameId, score, prev));
  };

  const handleBackToLessonsClick = () => {
    if (gameStarted) {
      setPendingExit('coperta');
      return;
    }
    setSelectedGame(null);
    setGameStarted(false);
    onNavigate('coperta');
  };

  const handleConfirmExit = () => {
    const dest = pendingExit ?? 'coperta';
    setPendingExit(null);
    setSelectedGame(null);
    setGameStarted(false);
    setRoundKey(0);
    if (dest === 'joaca-start') {
      window.requestAnimationFrame(scrollToGamesTitle);
    } else {
      onNavigate('coperta');
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-2.5 py-4 sm:px-5 sm:py-6 projection-container">
      <article className="rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/90 px-4 py-5 sm:px-8 sm:py-8">
        <header className="mb-5 border-b border-[var(--rule)] pb-4 text-center">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-center font-calligraphy leading-[1.12] text-[var(--accent)] text-balance text-[clamp(1.65rem,3.6vw,2.75rem)]">
              Riga Crypto și lapona Enigel
            </h1>
            <p className="mt-0.5 text-center sm:text-right unified-text font-semibold tracking-wide text-[var(--ink)] sm:pr-4 md:pr-10">
              de Ion Barbu
            </p>
            <div className="mt-2 flex items-center justify-center gap-2 sm:gap-3 text-center">
              <MushroomEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[var(--accent)]" />
              <p className="font-body italic text-[0.86rem] sm:text-[0.94rem] text-[var(--ink)]">
                text poetic modernist, baladă cultă, per. interbelică: 1924, 1930
              </p>
              <MushroomEmblem className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[var(--accent)]" />
            </div>
          </div>
        </header>

        {!selectedGame ? (
          <div className="mx-auto max-w-2xl grid grid-cols-2 gap-3 sm:gap-4">
            {GAMES_META.map((game, idx) => (
              <button
                key={game.id}
                type="button"
                onClick={() => handleSelectGame(game.id)}
                className={`group rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 p-2.5 sm:p-3 flex flex-col items-center gap-2 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  GAMES_META.length === 5 && idx === 4
                    ? 'col-span-2 w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.5rem)] mx-auto'
                    : ''
                }`}
              >
                <div className="w-full overflow-hidden rounded-md border border-[var(--rule)] bg-[var(--canvas)] aspect-[4/3]">
                  <img
                    src={game.imageSrc}
                    alt={game.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover plate-image transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="section-artistic-title text-[0.98rem] sm:text-lg leading-snug text-[var(--accent)] text-center px-0.5">
                  {game.funnyTitle}
                </h2>
              </button>
            ))}
          </div>
        ) : (
          activeMeta && (
            <div className="space-y-5">
              {/* Compact top bar: ONLY the other 4 games */}
              <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[var(--rule)] pb-3.5">
                {otherGames.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleSelectGame(g.id)}
                    className="rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3 py-1.5 text-[0.8rem] sm:text-[0.84rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
                  >
                    {g.shortTitle}
                  </button>
                ))}
              </div>

              <h2 className="section-artistic-title text-2xl sm:text-3xl text-[var(--accent)] text-center">
                {activeMeta.funnyTitle}
              </h2>

              {/* Explanations + scoring rules + "(Re)Începe" button */}
              <section className="rounded-lg border border-[var(--rule)] bg-[var(--surface)]/55 px-5 py-4 space-y-2.5">
                <div>
                  <h3 className="unified-text font-bold text-[var(--accent-secondary)]">
                    Cum se joacă
                  </h3>
                  <div className="mt-1 editorial-prose text-[var(--ink)]">
                    <p>{activeMeta.instructions}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-[var(--rule)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="unified-text font-bold text-[var(--accent-secondary)]">
                      Punctaj
                    </h3>
                    {bestScores[activeMeta.id] !== undefined && (
                      <span className="unified-text text-[var(--ink-muted)] tabular-nums">
                        Record personal: {bestScores[activeMeta.id]} / {activeMeta.maxScore} p.
                      </span>
                    )}
                  </div>
                  <ul className="mt-1 space-y-1 unified-text text-[var(--ink)] list-disc pl-5">
                    {activeMeta.scoring.map((line, i) => (
                      <li key={i} className="text-justify-ro">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={handleStartOrRegenerate}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-6 py-2 text-[0.92rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>(Re)începe</span>
                  </button>
                </div>
              </section>

              {gameStarted && (
                <>
                  {activeMeta.id === 'vama' && (
                    <VamaGame
                      key={`vama-${roundKey}`}
                      onFinish={(score) => handleFinishRound('vama', score)}
                      onRestart={handleStartOrRegenerate}
                    />
                  )}
                  {activeMeta.id === 'detectiv' && (
                    <DetectivGame
                      key={`detectiv-${roundKey}`}
                      onFinish={(score) => handleFinishRound('detectiv', score)}
                      onRestart={handleStartOrRegenerate}
                    />
                  )}
                  {activeMeta.id === 'menestrel' && (
                    <MenestrelGame
                      key={`menestrel-${roundKey}`}
                      onFinish={(score) => handleFinishRound('menestrel', score)}
                      onRestart={handleStartOrRegenerate}
                    />
                  )}
                  {activeMeta.id === 'cronologic' && (
                    <ChronologicGame
                      key={`cronologic-${roundKey}`}
                      seed={roundKey}
                      onFinish={(score) => handleFinishRound('cronologic', score)}
                      onRestart={handleStartOrRegenerate}
                    />
                  )}
                  {activeMeta.id === 'fuga' && (
                    <FugaCiupercutelorGame
                      key={`fuga-${roundKey}`}
                      onFinish={(score) => handleFinishRound('fuga', score)}
                      onRestart={handleStartOrRegenerate}
                    />
                  )}
                </>
              )}
            </div>
          )
        )}

        {/* Centered bottom button exclusive to Joacă */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleBackToLessonsClick}
            className="rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-5 py-2 text-[0.88rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Înapoi la lecții
          </button>
        </div>

        {/* Exit confirmation dialog when a game is already in progress */}
        {pendingExit && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-game-warning-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[2px]"
          >
            <div className="w-full max-w-md rounded-xl border border-[var(--accent)] bg-[var(--surface-elevated)] p-6 shadow-xl space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="w-6 h-6 shrink-0 text-[var(--poem-red)] mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h2
                    id="exit-game-warning-title"
                    className="section-artistic-title text-xl text-[var(--ink)]"
                  >
                    {pendingExit === 'joaca-start'
                      ? 'Atenție — reveniți la pagina Joacă?'
                      : 'Atenție — părăsiți jocul?'}
                  </h2>
                  <p className="unified-text text-justify-ro text-[var(--ink-muted)]">
                    {pendingExit === 'joaca-start'
                      ? 'Jocul este în desfășurare. Dacă confirmați întoarcerea la pagina de start Joacă, punctajul acumulat în această rundă se va pierde, iar jocul va fi resetat.'
                      : 'Jocul este în desfășurare. Dacă confirmați întoarcerea la lecții, punctajul acumulat în această rundă se va pierde, iar jocul va fi resetat.'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[var(--rule)]">
                <button
                  type="button"
                  onClick={() => setPendingExit(null)}
                  className="rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] transition-colors cursor-pointer"
                >
                  Rămân în joc
                </button>
                <button
                  type="button"
                  onClick={handleConfirmExit}
                  className="rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
                >
                  {pendingExit === 'joaca-start'
                    ? 'Confirmă și revino la Joacă'
                    : 'Confirmă și ieși la lecții'}
                </button>
              </div>
            </div>
          </div>
        )}

        <SectionFooter plates={[FOOTER_PLATES.minstrel, FOOTER_PLATES.forest]} />
      </article>
    </main>
  );
}
