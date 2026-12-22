import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  History,
  Shuffle,
} from 'lucide-react';
import { ALL_TICKETS, SECTION_META } from '../data/tickets';
import type { StudyProgress, Ticket } from '../types';
import { Formula, RichText } from './Formula';
import { PhysicsDiagram } from './PhysicsDiagram';

interface ExamSimViewProps {
  progress: StudyProgress;
  onSaveMock: (ticketId: number, mode: 'core20' | 'all25', grade: 2 | 3 | 4 | 5, timeSpentSec: number) => void;
  onOpenTicket: (id: number) => void;
}

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  progress,
  onSaveMock,
  onOpenTicket,
}) => {
  const [poolMode, setPoolMode] = useState<'core20' | 'all25'>('core20');
  const [prepPresetMin, setPrepPresetMin] = useState<5 | 15 | 40>(5);
  const [drawn, setDrawn] = useState<Ticket | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [scratch, setScratch] = useState('');
  const [savedGrade, setSavedGrade] = useState<number | null>(null);

  useEffect(() => {
    if (!drawn || revealed) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [drawn, revealed]);

  const drawTicket = () => {
    const candidates =
      poolMode === 'core20'
        ? ALL_TICKETS.filter((t) => progress.core20Ids.includes(t.id))
        : ALL_TICKETS;
    const nextPool =
      candidates.length > 1 && drawn
        ? candidates.filter((t) => t.id !== drawn.id)
        : candidates;
    const pick = nextPool[Math.floor(Math.random() * nextPool.length)];
    setDrawn(pick);
    setElapsedSec(0);
    setRevealed(false);
    setScratch('');
    setSavedGrade(null);
  };

  const remaining = Math.max(0, prepPresetMin * 60 - elapsedSec);
  const rMin = Math.floor(remaining / 60);
  const rSec = remaining % 60;

  const isInCore = drawn ? progress.core20Ids.includes(drawn.id) : false;

  return (
    <div className="space-y-6 animate-enter">
      {/* Control Bar */}
      <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-accent" />
              Симулятор экзамена ЮУрГУ
            </h1>
            <p className="text-sm text-muted mt-1">
              Вытяни билет как вживую: набросай план ответа и формулу задачи в черновик, потом сверься с эталоном на «4».
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex rounded-xl border border-line bg-subtle p-1">
              <button
                type="button"
                onClick={() => setPoolMode('core20')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  poolMode === 'core20' ? 'bg-card text-ink shadow-sm' : 'text-muted'
                }`}
              >
                Мои 20 билетов
              </button>
              <button
                type="button"
                onClick={() => setPoolMode('all25')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  poolMode === 'all25' ? 'bg-card text-ink shadow-sm' : 'text-muted'
                }`}
              >
                Все 25 (удача!)
              </button>
            </div>

            <div className="flex rounded-xl border border-line bg-subtle p-1">
              {([5, 15, 40] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPrepPresetMin(m)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-num font-semibold transition-colors ${
                    prepPresetMin === m ? 'bg-card text-ink shadow-sm' : 'text-muted'
                  }`}
                >
                  {m}м
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={drawTicket}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              {drawn ? 'Вытянуть другой' : 'Вытянуть билет'}
            </button>
          </div>
        </div>
      </section>

      {/* Drawn Ticket Card (styled like authentic ЮУрГУ exam sheet) */}
      {drawn ? (
        <section className="rounded-2xl border-2 border-line-strong bg-card p-6 md:p-8 shadow-sm space-y-6 animate-enter">
          {/* Official Header */}
          <div className="border-b-2 border-line pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-widest text-muted">
                Южно-Уральский государственный университет · Многопрофильный колледж
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-ink flex flex-wrap items-center gap-2.5">
                ЭКЗАМЕНАЦИОННЫЙ БИЛЕТ №{drawn.id}
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${
                    isInCore
                      ? SECTION_META[drawn.section].badgeClass
                      : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
                  }`}
                >
                  {isInCore ? 'Из твоих 20' : 'Запасной! (попробуй выкрутиться)'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-subtle border border-line font-mono-num text-lg font-bold text-ink shrink-0">
              <Clock className="w-4 h-4 text-accent" />
              {String(rMin).padStart(2, '0')}:{String(rSec).padStart(2, '0')}
            </div>
          </div>

          {/* 1. Theoretical question + 2. Practical task */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-xl border border-line bg-subtle/50 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-accent">
                1. Теоретический вопрос
              </div>
              <p className="text-sm sm:text-base font-medium text-ink leading-relaxed">
                {drawn.title}
              </p>
            </div>

            <div className="rounded-xl border border-line bg-subtle/50 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                2. Практическое задание (типичное к билету)
              </div>
              <p className="text-sm sm:text-base font-medium text-ink leading-relaxed">
                {drawn.tasks[0].statement}
              </p>
            </div>
          </div>

          {/* Scratchpad */}
          <div>
            <label htmlFor="exam-scratchpad" className="text-xs font-semibold uppercase tracking-wider text-muted block mb-2">
              Твой черновик (напиши определения, формулы, дано и ответ)
            </label>
            <textarea
              id="exam-scratchpad"
              value={scratch}
              onChange={(e) => setScratch(e.target.value)}
              rows={5}
              placeholder="1) Определение своими словами...&#10;2) Главные формулы с единицами СИ...&#10;3) Решение задачи: Дано..."
              className="w-full rounded-xl border border-line bg-subtle/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {revealed ? 'Скрыть эталон' : 'Сверить с эталоном на «4»'}
            </button>
            <button
              type="button"
              onClick={() => onOpenTicket(drawn.id)}
              className="text-sm font-medium text-accent hover:underline"
            >
              Открыть полный разбор билета №{drawn.id} →
            </button>
          </div>

          {revealed && (
            <div className="pt-5 border-t border-line space-y-5 animate-enter">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="space-y-3">
                  <div className="text-sm font-bold text-ink">Что надо было сказать на «4»:</div>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink/90">
                    {drawn.oralPlan.map((line, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-subtle/60 border border-line">
                        <RichText text={line} />
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {drawn.formulas
                      .filter((f) => f.isCore)
                      .map((f) => (
                        <div key={f.id} className="px-3 py-1.5 rounded-lg bg-accent-soft border border-blue-200 dark:border-blue-500/30">
                          <Formula latex={f.latex} />
                        </div>
                      ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <PhysicsDiagram ticketId={drawn.id} />
                  <div className="rounded-xl bg-subtle/60 border border-line p-4 space-y-1.5">
                    <div className="text-xs font-bold uppercase text-muted">Разбор задачи:</div>
                    {drawn.tasks[0].steps.map((s, idx) => (
                      <p key={idx} className="text-xs sm:text-sm text-ink/90">
                        {idx + 1}. <RichText text={s} />
                      </p>
                    ))}
                    <div className="pt-1 font-bold text-sm text-emerald-700 dark:text-emerald-400">
                      Ответ: {drawn.tasks[0].answer}
                    </div>
                  </div>
                </div>
              </div>

              {/* Self Grading */}
              <div className="rounded-xl border border-line bg-subtle/40 p-4">
                <div className="text-sm font-bold text-ink mb-2">
                  Поставь себе честную оценку (по критериям ЮУрГУ):
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {([2, 3, 4, 5] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        onSaveMock(drawn.id, poolMode, g, elapsedSec);
                        setSavedGrade(g);
                      }}
                      className={`px-4 py-2 rounded-xl border text-sm font-bold transition-colors ${
                        savedGrade === g
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : g === 4
                            ? 'border-blue-400 bg-accent-soft text-accent hover:bg-blue-600 hover:text-white'
                            : 'border-line bg-card text-ink hover:bg-subtle'
                      }`}
                    >
                      Оценка «{g}»
                    </button>
                  ))}
                  {savedGrade !== null && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 ml-2">
                      <CheckCircle2 className="w-4 h-4" /> Записано в историю!
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-line-strong bg-subtle/40 py-14 px-6 text-center space-y-3">
          <GraduationCap className="w-10 h-10 text-muted mx-auto" />
          <div className="font-display text-lg font-bold text-ink">
            Готов проверить себя?
          </div>
          <p className="text-sm text-muted max-w-md mx-auto">
            Нажми «Вытянуть билет» сверху. Совет: сначала проверь «Мои 20 билетов», а в конце Дня 3 включи режим «Все 25 (удача!)».
          </p>
        </section>
      )}

      {/* Mock Exam History */}
      {progress.mockHistory.length > 0 && (
        <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
          <h2 className="font-display text-base font-bold text-ink flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-muted" />
            История пробных экзаменов ({progress.mockHistory.length})
          </h2>
          <div className="divide-y divide-line">
            {progress.mockHistory.slice(0, 8).map((rec) => {
              const t = ALL_TICKETS.find((x) => x.id === rec.ticketId);
              return (
                <div key={rec.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span className="font-mono-num text-xs text-muted">{rec.date}</span>
                    <button
                      type="button"
                      onClick={() => onOpenTicket(rec.ticketId)}
                      className="font-semibold text-ink hover:text-accent truncate"
                    >
                      Билет №{rec.ticketId}: {t?.shortTitle}
                    </button>
                    <span className="hidden sm:inline text-[11px] text-muted">
                      ({rec.mode === 'core20' ? 'из 20' : 'из 25'})
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono-num text-muted">
                      {Math.floor(rec.timeSpentSec / 60)}м {rec.timeSpentSec % 60}с
                    </span>
                    <span
                      className={`font-mono-num text-xs font-bold px-2.5 py-0.5 rounded-md ${
                        rec.grade >= 4
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : rec.grade === 3
                            ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                      }`}
                    >
                      «{rec.grade}»
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
