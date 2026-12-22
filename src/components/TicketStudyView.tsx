import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  PenTool,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_TICKETS, SECTION_META } from '../data/tickets';
import type { Ticket, TicketStatus } from '../types';
import { Formula, RichText } from './Formula';
import { PhysicsDiagram } from './PhysicsDiagram';

interface TicketStudyViewProps {
  ticket: Ticket;
  status: TicketStatus;
  note: string;
  isCore20: boolean;
  onSelectTicket: (id: number) => void;
  onSetStatus: (id: number, status: TicketStatus) => void;
  onSetNote: (id: number, note: string) => void;
  onQuizResult: (isCorrect: boolean) => void;
  core20Ids: number[];
  statuses: Record<number, TicketStatus>;
}

type StudyTab = 'essence' | 'theory' | 'formulas' | 'tasks' | 'quiz';

export const TicketStudyView: React.FC<TicketStudyViewProps> = ({
  ticket,
  status,
  note,
  isCore20,
  onSelectTicket,
  onSetStatus,
  onSetNote,
  onQuizResult,
  core20Ids,
  statuses,
}) => {
  const [step, setStep] = useState<StudyTab>('essence');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [quizPicked, setQuizPicked] = useState<Record<string, number>>({});
  const [speaking, setSpeaking] = useState(false);

  // Reset local interactive state when switching tickets
  useEffect(() => {
    setStep('essence');
    setOpenHints({});
    setOpenSolutions({});
    setQuizPicked({});
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [ticket.id]);

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const toggleSpeak = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    const cleanText = [
      `Билет номер ${ticket.id}. ${ticket.shortTitle}.`,
      ticket.essence30s,
      `Аналогия: ${ticket.lifeAnalogy.title}. ${ticket.lifeAnalogy.text}`,
      'План устного ответа:',
      ...ticket.oralPlan,
    ]
      .join(' ')
      .replace(/\$[^$]*\$/g, ' ')
      .replace(/\*\*/g, '');
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'ru-RU';
    utter.rate = 1.02;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const sec = SECTION_META[ticket.section];
  const prevTicket = ALL_TICKETS.find((t) => t.id === ticket.id - 1);
  const nextTicket = ALL_TICKETS.find((t) => t.id === ticket.id + 1);

  const tabs: { id: StudyTab; label: string; icon: React.ReactNode }[] = [
    { id: 'essence', label: '1. Суть и схема', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'theory', label: '2. Теория', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'formulas', label: '3. Формулы', icon: <Calculator className="w-4 h-4" /> },
    { id: 'tasks', label: `4. Задачи (${ticket.tasks.length})`, icon: <PenTool className="w-4 h-4" /> },
    { id: 'quiz', label: '5. Ответ и тест', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  const handlePickQuiz = (qId: string, idx: number, correctIdx: number) => {
    if (quizPicked[qId] !== undefined) return;
    setQuizPicked((prev) => ({ ...prev, [qId]: idx }));
    onQuizResult(idx === correctIdx);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 animate-enter">
      {/* Left Ticket Picker (Desktop) */}
      <aside className="hidden lg:block no-print">
        <div className="sticky top-20 rounded-2xl border border-line bg-card p-3 max-h-[calc(100vh-6rem)] overflow-y-auto shadow-sm">
          <div className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted flex items-center justify-between">
            <span>Билеты ЮУрГУ (25)</span>
            <span className="font-mono-num">
              {core20Ids.filter((id) => statuses[id] === 'done').length}/20
            </span>
          </div>
          <div className="space-y-0.5 mt-1">
            {ALL_TICKETS.map((t) => {
              const active = t.id === ticket.id;
              const inCore = core20Ids.includes(t.id);
              const st = statuses[t.id] ?? 'new';
              const dot =
                st === 'done'
                  ? 'bg-emerald-500'
                  : st === 'almost'
                    ? 'bg-amber-500'
                    : st === 'hard'
                      ? 'bg-rose-500'
                      : 'bg-slate-300 dark:bg-slate-600';
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTicket(t.id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                    active
                      ? 'bg-accent-soft text-accent font-semibold'
                      : inCore
                        ? 'text-ink hover:bg-subtle'
                        : 'text-muted hover:bg-subtle opacity-75'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
                  <span className="font-mono-num font-bold w-6 shrink-0">№{t.id}</span>
                  <span className="truncate flex-1">{t.shortTitle}</span>
                  {!inCore && (
                    <span className="text-[9px] uppercase px-1 rounded bg-subtle text-muted">
                      зап
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Ticket Content */}
      <div className="min-w-0 space-y-5">
        {/* Mobile ticket selector */}
        <div className="lg:hidden no-print">
          <label htmlFor="mobile-ticket-select" className="sr-only">
            Выбрать билет
          </label>
          <select
            id="mobile-ticket-select"
            value={ticket.id}
            onChange={(e) => onSelectTicket(Number(e.target.value))}
            className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm font-medium text-ink"
          >
            {ALL_TICKETS.map((t) => (
              <option key={t.id} value={t.id}>
                Билет №{t.id} — {t.shortTitle} {core20Ids.includes(t.id) ? '(ТОП-20)' : '(запас)'}
              </option>
            ))}
          </select>
        </div>

        {/* Ticket Header Card */}
        <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-md bg-ink text-white dark:bg-blue-600">
                Билет №{ticket.id}
              </span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-md border ${sec.badgeClass}`}>
                {sec.name}
              </span>
              <span className="text-xs font-medium px-2 py-1 rounded-md bg-subtle text-muted">
                {isCore20 ? `День ${ticket.daySuggested} · ~${ticket.minutes} мин` : 'Запасной билет'}
              </span>
              {ticket.overlap50.length > 0 && (
                <span className="text-xs font-mono-num px-2 py-1 rounded-md bg-subtle text-muted">
                  ≈ вопрос #{ticket.overlap50.join(', ')} из 50
                </span>
              )}
            </div>

            {'speechSynthesis' in window && (
              <button
                type="button"
                onClick={toggleSpeak}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                  speaking
                    ? 'border-blue-400 bg-accent-soft text-accent'
                    : 'border-line bg-subtle text-muted hover:text-ink'
                }`}
              >
                {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {speaking ? 'Стоп' : 'Озвучить'}
              </button>
            )}
          </div>

          <h1 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
            {ticket.title}
          </h1>

          {ticket.whyInCore && (
            <p className="mt-2 text-xs text-muted">
              <span className="font-semibold text-accent">Зачем в ТОП-20:</span> {ticket.whyInCore}
            </p>
          )}

          {/* Step Tabs */}
          <div className="mt-5 flex overflow-x-auto gap-1.5 pb-1 no-print">
            {tabs.map((tab) => {
              const active = step === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStep(tab.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-subtle/70 border-line text-muted hover:text-ink hover:bg-subtle'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 1: ESSENCE & DIAGRAM */}
        {step === 'essence' && (
          <div className="space-y-4 animate-enter">
            <div className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm space-y-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
                  Суть за 30 секунд (простыми словами)
                </div>
                <p className="text-base leading-relaxed text-ink">
                  <RichText text={ticket.essence30s} />
                </p>
              </div>

              <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  Пример из жизни: {ticket.lifeAnalogy.title}
                </div>
                <p className="text-sm text-ink/90 leading-relaxed">
                  <RichText text={ticket.lifeAnalogy.text} />
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2">
                <PhysicsDiagram ticketId={ticket.id} />
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-sm text-ink">
                    {ticket.sketchGuide.title}
                  </h3>
                  <ol className="space-y-2 text-sm text-muted list-decimal list-inside">
                    {ticket.sketchGuide.steps.map((s, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <RichText text={s} />
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep('theory')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Дальше: Теория по пунктам <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: THEORY */}
        {step === 'theory' && (
          <div className="space-y-4 animate-enter">
            {ticket.theory.map((block, idx) => (
              <section key={idx} className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
                <h2 className="font-display text-base sm:text-lg font-bold text-ink mb-3 flex items-center gap-2">
                  <span className="font-mono-num text-xs px-2 py-0.5 rounded bg-subtle text-accent">
                    {idx + 1}
                  </span>
                  {block.heading}
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-ink/90 leading-relaxed">
                  {block.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span>
                        <RichText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
                {block.note && (
                  <div className="mt-4 rounded-xl bg-accent-soft/70 border border-blue-200 dark:border-blue-500/30 px-4 py-3 text-xs sm:text-sm text-ink">
                    <span className="font-bold text-accent">Подсказка к экзамену: </span>
                    <RichText text={block.note} />
                  </div>
                )}
              </section>
            ))}

            {ticket.commonTraps.length > 0 && (
              <section className="rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/50 dark:bg-rose-500/10 p-5">
                <div className="flex items-center gap-2 font-bold text-sm text-rose-700 dark:text-rose-300 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  Ловушки, на которых теряют оценку «4»
                </div>
                <ul className="space-y-1.5 text-sm text-ink/90">
                  {ticket.commonTraps.map((trap, idx) => (
                    <li key={idx}>
                      • <RichText text={trap} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep('essence')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-card hover:bg-subtle text-ink text-sm font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={() => setStep('formulas')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Дальше: Формулы <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: FORMULAS */}
        {step === 'formulas' && (
          <div className="space-y-4 animate-enter">
            {ticket.formulas.map((f) => (
              <section
                key={f.id}
                className={`rounded-2xl border bg-card p-5 md:p-6 shadow-sm ${
                  f.isCore ? 'border-blue-200 dark:border-blue-500/35' : 'border-line'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="font-display font-bold text-base text-ink">{f.title}</h3>
                  {f.isCore && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-accent-soft text-accent">
                      Обязательно на «4»
                    </span>
                  )}
                </div>

                <div className="rounded-xl bg-subtle/70 border border-line py-4 px-4 text-center overflow-x-auto formula-hero mb-4">
                  <Formula latex={f.latex} display />
                </div>

                <p className="text-sm text-ink/90 mb-3">
                  <span className="font-semibold text-muted">Простыми словами: </span>
                  <RichText text={f.plainMeaning} />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                  {f.vars.map((v, vIdx) => (
                    <div
                      key={vIdx}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-subtle/50 border border-line text-xs sm:text-sm"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-semibold shrink-0 text-accent">
                          <Formula latex={v.symbol} />
                        </span>
                        <span className="text-muted truncate">{v.name}</span>
                      </span>
                      <span className="font-mono-num text-[11px] font-semibold text-ink shrink-0">
                        {v.unit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-lg px-3.5 py-2.5">
                  <span className="font-bold">Как запомнить: </span>
                  <RichText text={f.memoryHook} />
                </div>

                {f.rearrangements && f.rearrangements.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-line flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                      Как выразить:
                    </span>
                    {f.rearrangements.map((r, rIdx) => (
                      <div
                        key={rIdx}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-subtle text-xs sm:text-sm"
                      >
                        <span className="text-muted">{r.label}:</span>
                        <Formula latex={r.latex} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep('theory')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-card hover:bg-subtle text-ink text-sm font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={() => setStep('tasks')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Дальше: Практические задачи <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: WORKED TASKS */}
        {step === 'tasks' && (
          <div className="space-y-4 animate-enter">
            {ticket.tasks.map((task, idx) => {
              const showHint = !!openHints[task.id];
              const showSol = !!openSolutions[task.id];
              return (
                <section key={task.id} className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold text-base text-ink">
                      Задача {idx + 1}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                        task.difficulty === 'Базовая'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                      }`}
                    >
                      {task.difficulty}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-ink leading-relaxed">{task.statement}</p>

                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-semibold text-muted py-1">Дано:</span>
                    {task.given.map((g, gIdx) => (
                      <span
                        key={gIdx}
                        className="font-mono-num text-xs px-2.5 py-1 rounded-md bg-subtle border border-line text-ink"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  {task.siHint && (
                    <div className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-lg px-3 py-2">
                      <span className="font-semibold">СИ-ловушка:</span> {task.siHint}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line bg-subtle hover:bg-card text-xs sm:text-sm font-medium text-ink transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-accent" />
                      {showHint ? 'Скрыть формулу' : 'Подсказка (формула)'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSolutions((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      {showSol ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                      {showSol ? 'Скрыть решение' : 'Показать разбор решения'}
                    </button>
                  </div>

                  {showHint && (
                    <div className="rounded-xl bg-accent-soft/60 border border-blue-200 dark:border-blue-500/30 p-3 text-center overflow-x-auto animate-enter">
                      <Formula latex={task.formulaHint} display />
                    </div>
                  )}

                  {showSol && (
                    <div className="rounded-xl bg-subtle/60 border border-line p-4 space-y-2.5 animate-enter">
                      <ol className="space-y-2 text-sm text-ink list-decimal list-inside">
                        {task.steps.map((s, sIdx) => (
                          <li key={sIdx} className="leading-relaxed">
                            <RichText text={s} />
                          </li>
                        ))}
                      </ol>
                      <div className="pt-2 border-t border-line flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Ответ: {task.answer}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep('formulas')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-card hover:bg-subtle text-ink text-sm font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={() => setStep('quiz')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Дальше: Устный ответ и тест <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: ORAL PLAN + QUIZ + SELF-RATING */}
        {step === 'quiz' && (
          <div className="space-y-4 animate-enter">
            {/* Oral Answer Plan */}
            <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink mb-3">
                Как ответить устно за 60 секунд (готовые фразы)
              </h2>
              <div className="space-y-2.5">
                {ticket.oralPlan.map((line, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-subtle/60 border border-line text-sm text-ink leading-relaxed"
                  >
                    <span className="font-mono-num text-xs font-bold w-6 h-6 rounded-full bg-card border border-line flex items-center justify-center shrink-0 text-accent">
                      {idx + 1}
                    </span>
                    <span>
                      <RichText text={line} />
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Self-Check Quiz */}
            <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm space-y-5">
              <h2 className="font-display text-base sm:text-lg font-bold text-ink">
                Мини-проверка понимания
              </h2>
              {ticket.quiz.map((q, qIdx) => {
                const picked = quizPicked[q.id];
                const answered = picked !== undefined;
                return (
                  <div key={q.id} className="space-y-2.5 pb-4 border-b border-line last:border-b-0 last:pb-0">
                    <div className="text-sm sm:text-[15px] font-semibold text-ink">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        let style = 'border-line bg-subtle/50 hover:bg-subtle text-ink';
                        if (answered) {
                          if (oIdx === q.correctIndex) {
                            style =
                              'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300';
                          } else if (oIdx === picked) {
                            style =
                              'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300';
                          } else {
                            style = 'border-line bg-subtle/30 text-muted opacity-65';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={answered}
                            onClick={() => handlePickQuiz(q.id, oIdx, q.correctIndex)}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${style}`}
                          >
                            {opt.isLatex ? <Formula latex={opt.label} /> : opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="text-xs sm:text-sm text-muted bg-subtle/60 border border-line rounded-lg px-3 py-2 animate-enter">
                        <span className="font-semibold text-ink">Разбор: </span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>

            {/* Checklist on 4 + Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <h3 className="font-display font-bold text-sm text-ink mb-3">
                  Чек-лист этого билета на «4»
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted">
                  {ticket.examChecklist4.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="text-ink/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <label
                  htmlFor={`note-${ticket.id}`}
                  className="font-display font-bold text-sm text-ink block mb-2"
                >
                  Твои личные пометки (сохраняются автоматически)
                </label>
                <textarea
                  id={`note-${ticket.id}`}
                  value={note}
                  onChange={(e) => onSetNote(ticket.id, e.target.value)}
                  rows={4}
                  placeholder="Например: путаю знак в законе Гука, повторить задачу №2..."
                  className="w-full rounded-xl border border-line bg-subtle/60 px-3 py-2 text-sm text-ink placeholder:text-muted/70 resize-none"
                />
              </section>
            </div>

            {/* Self Rating Action Bar */}
            <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
              <div className="text-sm font-bold text-ink mb-3">
                Как оцениваешь этот билет сейчас?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => onSetStatus(ticket.id, 'hard')}
                  className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                    status === 'hard'
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'border-rose-200 bg-rose-50/70 text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
                  }`}
                >
                  Тяжело — повторю
                </button>
                <button
                  type="button"
                  onClick={() => onSetStatus(ticket.id, 'almost')}
                  className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                    status === 'almost'
                      ? 'bg-amber-500 border-amber-500 text-white'
                      : 'border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300'
                  }`}
                >
                  Почти знаю (на «3»)
                </button>
                <button
                  type="button"
                  onClick={() => onSetStatus(ticket.id, 'done')}
                  className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                    status === 'done'
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                  }`}
                >
                  Сдам на «4»!
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Prev / Next Ticket Navigation */}
        <div className="flex items-center justify-between pt-2 no-print">
          {prevTicket ? (
            <button
              type="button"
              onClick={() => onSelectTicket(prevTicket.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line bg-card hover:bg-subtle text-xs sm:text-sm font-medium text-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-mono-num">№{prevTicket.id}</span>
              <span className="hidden sm:inline truncate max-w-[160px]">{prevTicket.shortTitle}</span>
            </button>
          ) : (
            <div />
          )}
          {nextTicket ? (
            <button
              type="button"
              onClick={() => onSelectTicket(nextTicket.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line bg-card hover:bg-subtle text-xs sm:text-sm font-medium text-ink transition-colors"
            >
              <span className="hidden sm:inline truncate max-w-[160px]">{nextTicket.shortTitle}</span>
              <span className="font-mono-num">№{nextTicket.id}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};
