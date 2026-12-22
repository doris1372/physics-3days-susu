import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Puzzle,
  RefreshCw,
  Scale,
  XCircle,
  Zap,
} from 'lucide-react';
import { FORMULA_CHALLENGES, SI_DRILL_QUESTIONS } from '../data/flashcardsAndGames';
import { ALL_TICKETS, SECTION_META } from '../data/tickets';
import type { StudyProgress } from '../types';
import { Formula, RichText } from './Formula';

interface PracticeViewProps {
  progress: StudyProgress;
  onRecordFlashcard: (cardId: string, box: number) => void;
  onRecordQuiz: (isCorrect: boolean) => void;
  onOpenTicket: (id: number) => void;
}

type PracticeMode = 'cards' | 'quiz' | 'builder' | 'si';

interface FlashcardItem {
  id: string;
  ticketId: number;
  kind: 'Формула' | 'Определение' | 'Запоминалка';
  front: string;
  frontLatex?: string;
  back: string;
  backLatex?: string;
  hint: string;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  progress,
  onRecordFlashcard,
  onRecordQuiz,
  onOpenTicket,
}) => {
  const [mode, setMode] = useState<PracticeMode>('cards');
  const [dayFilter, setDayFilter] = useState<0 | 1 | 2 | 3>(0); // 0 = all core 20

  // --- Flashcards ---
  const deck = useMemo<FlashcardItem[]>(() => {
    const tickets = ALL_TICKETS.filter((t) => {
      if (!progress.core20Ids.includes(t.id)) return false;
      if (dayFilter !== 0 && t.daySuggested !== dayFilter) return false;
      return true;
    });
    const list: FlashcardItem[] = [];
    tickets.forEach((t) => {
      t.formulas.forEach((f) => {
        if (!f.isCore) return;
        list.push({
          id: `fc-${f.id}`,
          ticketId: t.id,
          kind: 'Формула',
          front: `Билет №${t.id}: ${f.title}`,
          back: f.plainMeaning,
          backLatex: f.latex,
          hint: f.memoryHook,
        });
      });
      list.push({
        id: `fc-def-${t.id}`,
        ticketId: t.id,
        kind: 'Определение',
        front: `Билет №${t.id}: объясни «${t.shortTitle}» за 15 секунд своими словами`,
        back: t.essence30s,
        hint: `Пример: ${t.lifeAnalogy.title}`,
      });
    });
    // Sort: unseen / hard first
    return list.sort((a, b) => {
      const ba = progress.flashcardStats[a.id]?.box ?? -1;
      const bb = progress.flashcardStats[b.id]?.box ?? -1;
      if (ba !== bb) return ba - bb;
      return a.ticketId - b.ticketId;
    });
  }, [progress.core20Ids, dayFilter, progress.flashcardStats]);

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const safeCardIdx = deck.length > 0 ? cardIdx % deck.length : 0;
  const currentCard = deck[safeCardIdx];

  const handleRateCard = useCallback(
    (box: number) => {
      if (!currentCard) return;
      onRecordFlashcard(currentCard.id, box);
      setFlipped(false);
      window.setTimeout(() => {
        setCardIdx((i) => i + 1);
      }, 150);
    },
    [currentCard, onRecordFlashcard]
  );

  useEffect(() => {
    if (mode !== 'cards') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === '1') {
        handleRateCard(0);
      } else if (flipped && e.key === '2') {
        handleRateCard(1);
      } else if (flipped && e.key === '3') {
        handleRateCard(2);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, flipped, handleRateCard]);

  // --- Lightning Quiz ---
  const [quizSeed, setQuizSeed] = useState(0);
  const quizQuestions = useMemo(() => {
    const pool = ALL_TICKETS.filter((t) => {
      if (!progress.core20Ids.includes(t.id)) return false;
      if (dayFilter !== 0 && t.daySuggested !== dayFilter) return false;
      return true;
    }).flatMap((t) => t.quiz.map((q) => ({ ...q, ticketId: t.id, ticketTitle: t.shortTitle })));
    // Deterministic-ish shuffle tied to quizSeed
    const shuffled = [...pool].sort((a, b) => {
      const ha = Math.sin(quizSeed * 99 + a.id.charCodeAt(1) * 13 + a.ticketId * 7);
      const hb = Math.sin(quizSeed * 99 + b.id.charCodeAt(1) * 13 + b.ticketId * 7);
      return ha - hb;
    });
    return shuffled.slice(0, 10);
  }, [progress.core20Ids, dayFilter, quizSeed]);

  const [qIdx, setQIdx] = useState(0);
  const [qPick, setQPick] = useState<number | null>(null);
  const [qScore, setQScore] = useState(0);
  const [qFinished, setQFinished] = useState(false);

  const resetQuiz = () => {
    setQuizSeed((s) => s + 1);
    setQIdx(0);
    setQPick(null);
    setQScore(0);
    setQFinished(false);
  };

  // --- Formula Builder ---
  const [bIdx, setBIdx] = useState(0);
  const [numPicked, setNumPicked] = useState<string[]>([]);
  const [denPicked, setDenPicked] = useState<string[]>([]);
  const [flatPicked, setFlatPicked] = useState<string[]>([]);
  const [activeSlot, setActiveSlot] = useState<'num' | 'den'>('num');
  const [bStatus, setBStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  const currentBuilder = FORMULA_CHALLENGES[bIdx % FORMULA_CHALLENGES.length];

  const resetBuilderSlots = () => {
    setNumPicked([]);
    setDenPicked([]);
    setFlatPicked([]);
    setActiveSlot('num');
    setBStatus('idle');
  };

  const addToken = (token: string) => {
    if (bStatus === 'ok') return;
    setBStatus('idle');
    if (currentBuilder.mode === 'fraction') {
      if (activeSlot === 'num') {
        setNumPicked((p) => (p.includes(token) ? p : [...p, token]));
      } else {
        setDenPicked((p) => (p.includes(token) ? p : [...p, token]));
      }
    } else {
      setFlatPicked((p) => (p.includes(token) ? p : [...p, token]));
    }
  };

  const checkBuilder = () => {
    const sortEq = (a: string[], b: string[]) =>
      a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);
    let ok = false;
    if (currentBuilder.mode === 'fraction') {
      ok =
        sortEq(numPicked, currentBuilder.numeratorTarget ?? []) &&
        sortEq(denPicked, currentBuilder.denominatorTarget ?? []);
    } else if (currentBuilder.mode === 'product') {
      ok = sortEq(flatPicked, currentBuilder.productTarget ?? []);
    } else {
      ok = sortEq(flatPicked, currentBuilder.sumTarget ?? []);
    }
    setBStatus(ok ? 'ok' : 'err');
    onRecordQuiz(ok);
  };

  // --- SI Drill ---
  const [siIdx, setSiIdx] = useState(0);
  const [siPick, setSiPick] = useState<number | null>(null);
  const [siScore, setSiScore] = useState(0);
  const currentSi = SI_DRILL_QUESTIONS[siIdx % SI_DRILL_QUESTIONS.length];

  const knownCardsCount = deck.filter((c) => (progress.flashcardStats[c.id]?.box ?? -1) === 2).length;

  const modeTabs: { id: PracticeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'cards', label: 'Флеш-карточки', icon: <Layers className="w-4 h-4" /> },
    { id: 'quiz', label: 'Блиц-квиз (10)', icon: <Zap className="w-4 h-4" /> },
    { id: 'builder', label: 'Собери формулу', icon: <Puzzle className="w-4 h-4" /> },
    { id: 'si', label: 'Тренажёр СИ', icon: <Scale className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 animate-enter">
      {/* Mode Switcher */}
      <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink">
              Активное запоминание
            </h1>
            <p className="text-sm text-muted">
              5 минут тренажёра дают больше пользы, чем 30 минут скучного перечитывания конспекта.
            </p>
          </div>
          {(mode === 'cards' || mode === 'quiz') && (
            <div className="flex rounded-xl border border-line bg-subtle p-1 self-start">
              {[
                { val: 0 as const, label: 'Все 20' },
                { val: 1 as const, label: 'День 1' },
                { val: 2 as const, label: 'День 2' },
                { val: 3 as const, label: 'День 3' },
              ].map((d) => (
                <button
                  key={d.val}
                  type="button"
                  onClick={() => {
                    setDayFilter(d.val);
                    setCardIdx(0);
                    setFlipped(false);
                    setQIdx(0);
                    setQPick(null);
                    setQScore(0);
                    setQFinished(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    dayFilter === d.val ? 'bg-card text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {modeTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                mode === t.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'border-line bg-subtle text-muted hover:text-ink hover:bg-card'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* MODE 1: FLASHCARDS */}
      {mode === 'cards' && currentCard && (
        <section className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-muted px-1">
            <span>
              Карточка <strong className="text-ink font-mono-num">{safeCardIdx + 1}</strong> из{' '}
              <span className="font-mono-num">{deck.length}</span>
            </span>
            <span>
              Уверенно знаю:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400 font-mono-num">
                {knownCardsCount}/{deck.length}
              </strong>
            </span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
            className="perspective-1000 w-full min-h-[290px]"
            aria-label="Перевернуть карточку"
          >
            <div
              className={`relative w-full min-h-[290px] transition-transform duration-300 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-accent-soft text-accent">
                    {currentCard.kind}
                  </span>
                  <span className="text-xs text-muted">Нажми или Space</span>
                </div>
                <div className="text-center py-6 space-y-3">
                  <div className="font-display text-xl sm:text-2xl font-bold text-ink leading-snug">
                    {currentCard.front}
                  </div>
                </div>
                <div className="text-center text-xs text-muted">
                  Сначала вспомни вслух, потом переверни!
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-blue-300 dark:border-blue-500/40 bg-card p-6 md:p-8 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Ответ
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenTicket(currentCard.ticketId);
                    }}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    Открыть билет №{currentCard.ticketId} →
                  </button>
                </div>
                <div className="text-center py-4 space-y-3">
                  {currentCard.backLatex && (
                    <div className="rounded-xl bg-subtle/80 border border-line py-3 px-4 overflow-x-auto formula-hero">
                      <Formula latex={currentCard.backLatex} display />
                    </div>
                  )}
                  <p className="text-sm sm:text-base text-ink leading-relaxed">
                    <RichText text={currentCard.back} />
                  </p>
                </div>
                <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-500/10 rounded-lg px-3 py-2 text-center">
                  <RichText text={currentCard.hint} />
                </div>
              </div>
            </div>
          </div>

          {flipped ? (
            <div className="grid grid-cols-3 gap-2.5 animate-enter">
              <button
                type="button"
                onClick={() => handleRateCard(0)}
                className="py-3 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 text-sm font-semibold transition-colors"
              >
                1 · Не помню
              </button>
              <button
                type="button"
                onClick={() => handleRateCard(1)}
                className="py-3 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 text-sm font-semibold transition-colors"
              >
                2 · Сомневаюсь
              </button>
              <button
                type="button"
                onClick={() => handleRateCard(2)}
                className="py-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 text-sm font-semibold transition-colors"
              >
                3 · Знаю на 4!
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              Показать ответ
            </button>
          )}
        </section>
      )}

      {/* MODE 2: LIGHTNING QUIZ */}
      {mode === 'quiz' && (
        <section className="max-w-2xl mx-auto rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm">
          {qFinished ? (
            <div className="text-center space-y-4 py-6">
              <div className="font-mono-num text-5xl font-extrabold text-ink">
                {qScore} / {quizQuestions.length}
              </div>
              <div className="font-display text-xl font-bold text-ink">
                {qScore >= 8
                  ? 'Отлично! Уровень уверенной «4»!'
                  : qScore >= 6
                    ? 'Хороший старт! Ещё один круг — и всё уляжется.'
                    : 'Нормально для нуля — пробегись по разборам и повтори!'}
              </div>
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <RefreshCw className="w-4 h-4" /> Новый раунд (10 вопросов)
              </button>
            </div>
          ) : (
            quizQuestions[qIdx] && (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-mono-num font-semibold">
                    Вопрос {qIdx + 1} / {quizQuestions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenTicket(quizQuestions[qIdx].ticketId)}
                    className="text-accent hover:underline"
                  >
                    Билет №{quizQuestions[qIdx].ticketId} ({quizQuestions[qIdx].ticketTitle})
                  </button>
                </div>

                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${((qIdx + (qPick !== null ? 1 : 0)) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                  {quizQuestions[qIdx].question}
                </h2>

                <div className="space-y-2.5">
                  {quizQuestions[qIdx].options.map((opt, idx) => {
                    const answered = qPick !== null;
                    let cls = 'border-line bg-subtle/50 hover:bg-subtle text-ink';
                    if (answered) {
                      if (idx === quizQuestions[qIdx].correctIndex) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300';
                      } else if (idx === qPick) {
                        cls =
                          'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300';
                      } else {
                        cls = 'border-line bg-subtle/30 text-muted opacity-60';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setQPick(idx);
                          const ok = idx === quizQuestions[qIdx].correctIndex;
                          if (ok) setQScore((s) => s + 1);
                          onRecordQuiz(ok);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${cls}`}
                      >
                        {opt.isLatex ? <Formula latex={opt.label} /> : opt.label}
                      </button>
                    );
                  })}
                </div>

                {qPick !== null && (
                  <div className="space-y-3 animate-enter">
                    <div className="rounded-xl bg-subtle/70 border border-line p-3.5 text-sm text-ink/90">
                      <span className="font-semibold text-ink">Разбор: </span>
                      {quizQuestions[qIdx].explanation}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (qIdx + 1 >= quizQuestions.length) {
                          setQFinished(true);
                        } else {
                          setQIdx((i) => i + 1);
                          setQPick(null);
                        }
                      }}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      {qIdx + 1 >= quizQuestions.length ? 'Показать результат' : 'Следующий вопрос'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </section>
      )}

      {/* MODE 3: FORMULA BUILDER */}
      {mode === 'builder' && (
        <section className="max-w-2xl mx-auto rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="font-mono-num">
              Формула {(bIdx % FORMULA_CHALLENGES.length) + 1} / {FORMULA_CHALLENGES.length}
            </span>
            <button
              type="button"
              onClick={() => onOpenTicket(currentBuilder.ticketId)}
              className="text-accent hover:underline"
            >
              Из билета №{currentBuilder.ticketId}
            </button>
          </div>

          <h2 className="font-display text-xl font-bold text-ink">{currentBuilder.prompt}</h2>

          {/* Assembly area */}
          <div className="rounded-xl border border-line bg-subtle/60 p-5 flex flex-wrap items-center justify-center gap-4 min-h-[120px]">
            <span className="font-mono-num text-2xl font-bold text-ink">
              {currentBuilder.targetLabel}
            </span>

            {currentBuilder.mode === 'fraction' ? (
              <div className="flex flex-col items-center gap-1.5 min-w-[160px]">
                <button
                  type="button"
                  onClick={() => setActiveSlot('num')}
                  className={`w-full min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-dashed flex flex-wrap items-center justify-center gap-1.5 transition-colors ${
                    activeSlot === 'num'
                      ? 'border-blue-500 bg-accent-soft/60'
                      : 'border-line-strong bg-card'
                  }`}
                >
                  {numPicked.length === 0 ? (
                    <span className="text-xs text-muted">числитель (наверх)</span>
                  ) : (
                    numPicked.map((t) => (
                      <span
                        key={t}
                        onClick={(e) => {
                          e.stopPropagation();
                          setNumPicked((p) => p.filter((x) => x !== t));
                          setBStatus('idle');
                        }}
                        className="px-2.5 py-1 rounded-md bg-blue-600 text-white font-mono-num text-sm font-bold cursor-pointer"
                      >
                        {t}
                      </span>
                    ))
                  )}
                </button>
                <div className="w-full h-0.5 bg-ink rounded-full" />
                <button
                  type="button"
                  onClick={() => setActiveSlot('den')}
                  className={`w-full min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-dashed flex flex-wrap items-center justify-center gap-1.5 transition-colors ${
                    activeSlot === 'den'
                      ? 'border-blue-500 bg-accent-soft/60'
                      : 'border-line-strong bg-card'
                  }`}
                >
                  {denPicked.length === 0 ? (
                    <span className="text-xs text-muted">знаменатель (вниз)</span>
                  ) : (
                    denPicked.map((t) => (
                      <span
                        key={t}
                        onClick={(e) => {
                          e.stopPropagation();
                          setDenPicked((p) => p.filter((x) => x !== t));
                          setBStatus('idle');
                        }}
                        className="px-2.5 py-1 rounded-md bg-blue-600 text-white font-mono-num text-sm font-bold cursor-pointer"
                      >
                        {t}
                      </span>
                    ))
                  )}
                </button>
              </div>
            ) : (
              <div className="min-w-[200px] min-h-[50px] px-3 py-2 rounded-lg border-2 border-dashed border-blue-400 bg-card flex flex-wrap items-center justify-center gap-2">
                {flatPicked.length === 0 ? (
                  <span className="text-xs text-muted">выбери детали ниже</span>
                ) : (
                  flatPicked.map((t, i) => (
                    <React.Fragment key={t}>
                      {i > 0 && (
                        <span className="font-mono-num font-bold text-muted">
                          {currentBuilder.mode === 'sum' ? '+' : '·'}
                        </span>
                      )}
                      <span
                        onClick={() => {
                          setFlatPicked((p) => p.filter((x) => x !== t));
                          setBStatus('idle');
                        }}
                        className="px-2.5 py-1 rounded-md bg-blue-600 text-white font-mono-num text-sm font-bold cursor-pointer"
                      >
                        {t}
                      </span>
                    </React.Fragment>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Token Pool */}
          <div className="flex flex-wrap justify-center gap-2">
            {currentBuilder.pool.map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => addToken(tok)}
                className="px-4 py-2 rounded-xl border border-line bg-card hover:bg-accent-soft hover:border-blue-400 font-mono-num text-sm font-bold text-ink transition-colors"
              >
                {tok}
              </button>
            ))}
          </div>

          {bStatus === 'ok' && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 dark:border-emerald-500/40 p-4 text-center space-y-2 animate-enter">
              <div className="flex items-center justify-center gap-2 font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5" /> Верно собрано!
              </div>
              <Formula latex={currentBuilder.displayLatex} display />
              <div className="text-xs text-muted">{currentBuilder.tip}</div>
            </div>
          )}

          {bStatus === 'err' && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-500/15 dark:border-rose-500/40 p-3 text-center text-sm text-rose-700 dark:text-rose-300 animate-enter">
              <div className="flex items-center justify-center gap-1.5 font-semibold">
                <XCircle className="w-4 h-4" /> Чуть не так! Подсказка: {currentBuilder.tip}
              </div>
            </div>
          )}

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={resetBuilderSlots}
              className="px-4 py-2.5 rounded-xl border border-line bg-subtle hover:bg-card text-sm font-medium text-muted hover:text-ink transition-colors"
            >
              Очистить
            </button>
            {bStatus === 'ok' ? (
              <button
                type="button"
                onClick={() => {
                  setBIdx((i) => i + 1);
                  resetBuilderSlots();
                }}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                Следующая формула <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={checkBuilder}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Проверить
              </button>
            )}
          </div>
        </section>
      )}

      {/* MODE 4: SI CONVERTER DRILL */}
      {mode === 'si' && (
        <section className="max-w-2xl mx-auto rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="font-mono-num">
              Перевод {(siIdx % SI_DRILL_QUESTIONS.length) + 1} / {SI_DRILL_QUESTIONS.length}
            </span>
            <span className="font-mono-num font-semibold text-emerald-600 dark:text-emerald-400">
              Верных подряд/всего: {siScore}
            </span>
          </div>

          <div className="text-center py-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
              Переведи в систему СИ ({currentSi.targetUnit})
            </div>
            <div className="font-mono-num text-3xl sm:text-4xl font-extrabold text-ink">
              {currentSi.rawValue}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentSi.options.map((opt, idx) => {
              const answered = siPick !== null;
              let cls = 'border-line bg-subtle/50 hover:bg-subtle text-ink';
              if (answered) {
                if (idx === currentSi.correctIndex) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300';
                } else if (idx === siPick) {
                  cls =
                    'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300';
                } else {
                  cls = 'border-line bg-subtle/30 text-muted opacity-60';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setSiPick(idx);
                    const ok = idx === currentSi.correctIndex;
                    if (ok) setSiScore((s) => s + 1);
                    onRecordQuiz(ok);
                  }}
                  className={`py-3 px-4 rounded-xl border font-mono-num text-sm font-semibold transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {siPick !== null && (
            <div className="space-y-3 animate-enter">
              <div className="rounded-xl bg-subtle/70 border border-line p-3.5 text-sm text-ink/90">
                <span className="font-semibold text-ink">Правило: </span>
                {currentSi.rule}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSiIdx((i) => i + 1);
                  setSiPick(null);
                }}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                Дальше <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
