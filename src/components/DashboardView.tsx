import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  ALL_TICKETS,
  OFFICIAL_CRITERIA,
  SECTION_META,
  STUDY_PLAN,
} from '../data/tickets';
import type { StudyProgress, TicketStatus } from '../types';

interface DashboardViewProps {
  progress: StudyProgress;
  onOpenTicket: (id: number) => void;
  onOpenTab: (tab: 'dashboard' | 'tickets' | 'practice' | 'exam' | 'cheatsheet') => void;
  onSetActiveDay: (day: 1 | 2 | 3) => void;
  onToggleCore20: (id: number) => void;
  onResetCore20: () => void;
}

const STATUS_STYLE: Record<TicketStatus, { label: string; dot: string; text: string }> = {
  new: { label: 'Не начато', dot: 'bg-slate-300 dark:bg-slate-600', text: 'text-muted' },
  hard: { label: 'Повторить', dot: 'bg-rose-500', text: 'text-rose-600 dark:text-rose-400' },
  almost: { label: 'На «3»', dot: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
  done: { label: 'На «4»', dot: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onOpenTicket,
  onOpenTab,
  onSetActiveDay,
  onToggleCore20,
  onResetCore20,
}) => {
  const [showCustomizer, setShowCustomizer] = useState(false);

  const coreTickets = useMemo(
    () => ALL_TICKETS.filter((t) => progress.core20Ids.includes(t.id)),
    [progress.core20Ids]
  );

  const reserveTickets = useMemo(
    () => ALL_TICKETS.filter((t) => !progress.core20Ids.includes(t.id)),
    [progress.core20Ids]
  );

  const doneCoreCount = coreTickets.filter((t) => progress.statuses[t.id] === 'done').length;
  const almostCoreCount = coreTickets.filter((t) => progress.statuses[t.id] === 'almost').length;
  const hardCoreCount = coreTickets.filter((t) => progress.statuses[t.id] === 'hard').length;
  const doneAllCount = ALL_TICKETS.filter((t) => progress.statuses[t.id] === 'done').length;
  const probabilityPct = Math.round((doneAllCount / 25) * 100);
  const goalPct = Math.round((progress.core20Ids.length / 25) * 100);
  const totalStudiedMin =
    progress.dailyMinutes[1] + progress.dailyMinutes[2] + progress.dailyMinutes[3];

  const activeDayPlan = STUDY_PLAN.find((d) => d.day === progress.activeDay) ?? STUDY_PLAN[0];

  const nextRecommended = useMemo(() => {
    const firstNotDone = coreTickets.find((t) => progress.statuses[t.id] !== 'done');
    return firstNotDone ?? coreTickets[0] ?? ALL_TICKETS[0];
  }, [coreTickets, progress.statuses]);

  const quizAccuracy =
    progress.quizStats.answered > 0
      ? Math.round((progress.quizStats.correct / progress.quizStats.answered) * 100)
      : null;

  return (
    <div className="space-y-6 animate-enter">
      {/* Hero Summary */}
      <section className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              ЮУрГУ МпК · Физика (1 семестр) · Цель «4»
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink mb-2">
              20 билетов за 3 дня — по 3 часа в день
            </h1>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              Мы изучили оба твоих списка: <strong className="text-ink font-semibold">25 экзаменационных билетов ЮУрГУ</strong> и лист на <strong className="text-ink font-semibold">50 вопросов</strong>. В твой план попали 20 самых выгодных билетов — они связаны цепочкой, закрывают максимум задач и дают <strong className="text-ink font-semibold">80% шанс</strong> вытянуть знакомый билет.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenTicket(nextRecommended.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                {doneCoreCount === 0
                  ? `Начать с билета №${nextRecommended.id}`
                  : `Продолжить: билет №${nextRecommended.id}`}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTab('practice')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-subtle hover:bg-card text-ink text-sm font-medium transition-colors"
              >
                <Layers className="w-4 h-4 text-muted" />
                Флеш-карточки и квиз
              </button>
              <button
                type="button"
                onClick={() => setShowCustomizer((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-card hover:bg-subtle text-muted hover:text-ink text-sm font-medium transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Мои 20 билетов ({progress.core20Ids.length}/20)
              </button>
            </div>
          </div>

          {/* Readiness Card */}
          <div className="lg:w-80 shrink-0 rounded-xl border border-line bg-subtle/60 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                Шанс на знакомый билет
              </span>
              <span className="font-mono-num text-xl font-bold text-ink">
                {probabilityPct}% <span className="text-xs font-normal text-muted">/ {goalPct}%</span>
              </span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-3">
              <div
                className="absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-300"
                style={{ width: `${(doneAllCount / 25) * 100}%` }}
              />
              <div
                className="absolute inset-y-0 w-0.5 bg-blue-600 dark:bg-blue-400"
                style={{ left: `${goalPct}%` }}
                title={`Цель: ${goalPct}%`}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="rounded-lg bg-card border border-line py-2 px-1">
                <div className="font-mono-num text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {doneCoreCount}/20
                </div>
                <div className="text-[11px] text-muted">На «4»</div>
              </div>
              <div className="rounded-lg bg-card border border-line py-2 px-1">
                <div className="font-mono-num text-lg font-bold text-amber-600 dark:text-amber-400">
                  {almostCoreCount + hardCoreCount}
                </div>
                <div className="text-[11px] text-muted">В работе</div>
              </div>
              <div className="rounded-lg bg-card border border-line py-2 px-1">
                <div className="font-mono-num text-lg font-bold text-ink">
                  {Math.round((totalStudiedMin / 540) * 100)}%
                </div>
                <div className="text-[11px] text-muted">{totalStudiedMin}/540м</div>
              </div>
            </div>
            {quizAccuracy !== null && (
              <div className="mt-3 text-xs text-muted flex items-center justify-between pt-2.5 border-t border-line">
                <span>Точность мини-тестов:</span>
                <span className="font-mono-num font-semibold text-ink">
                  {quizAccuracy}% ({progress.quizStats.correct}/{progress.quizStats.answered})
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customizer for "Мои 20 билетов" */}
      {showCustomizer && (
        <section className="rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-card p-5 md:p-6 shadow-sm animate-enter">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">
                Настрой свои 20 билетов ({progress.core20Ids.length}/20 выбрано)
              </h2>
              <p className="text-xs sm:text-sm text-muted">
                Хочешь заменить сложный билет (например, №17 или №19) на лёгкий без задач (№14 кристаллы или №25 молния и плазма)? Сначала сними галочку с ненужного, затем выбери запасной.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetCore20}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-line hover:bg-subtle text-muted hover:text-ink transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Вернуть наш ТОП-20
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {ALL_TICKETS.map((t) => {
              const selected = progress.core20Ids.includes(t.id);
              const disabledAdd = !selected && progress.core20Ids.length >= 20;
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={disabledAdd}
                  onClick={() => onToggleCore20(t.id)}
                  className={`flex items-center gap-2.5 text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors ${
                    selected
                      ? 'border-blue-400 bg-accent-soft text-ink dark:border-blue-500/50'
                      : disabledAdd
                        ? 'border-line bg-subtle/40 text-muted opacity-50 cursor-not-allowed'
                        : 'border-line bg-card hover:bg-subtle text-muted hover:text-ink'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      selected
                        ? 'bg-blue-600 text-white'
                        : 'bg-subtle text-muted border border-line'
                    }`}
                  >
                    {t.id}
                  </span>
                  <span className="truncate font-medium">{t.shortTitle}</span>
                  {t.overlap50.length > 0 && (
                    <span className="ml-auto text-[10px] font-mono-num text-muted shrink-0">
                      ≈#{t.overlap50.join(',')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3-Day x 3-Hour Interactive Schedule */}
      <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-ink flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Твой план: 3 дня × 3 часа (180 мин)
            </h2>
            <p className="text-sm text-muted mt-0.5">
              50 минут фокус + 10 минут перерыв — мозг запоминает в 2 раза лучше, чем от зубрёжки подряд.
            </p>
          </div>
          <div className="flex rounded-xl border border-line bg-subtle p-1 shrink-0">
            {([1, 2, 3] as const).map((day) => {
              const active = progress.activeDay === day;
              const dayMins = progress.dailyMinutes[day];
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => onSetActiveDay(day)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-card text-ink shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  День {day}
                  <span className="ml-1.5 text-[11px] font-mono-num opacity-70">
                    {dayMins}м
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-4 pb-4 border-b border-line flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-display font-bold text-ink">{activeDayPlan.title}</div>
            <div className="text-xs sm:text-sm text-muted">{activeDayPlan.subtitle}</div>
          </div>
          <div className="w-48">
            <div className="flex justify-between text-[11px] text-muted mb-1 font-mono-num">
              <span>Время Дня {progress.activeDay}</span>
              <span>{progress.dailyMinutes[progress.activeDay]} / 180 мин</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{
                  width: `${Math.min(100, (progress.dailyMinutes[progress.activeDay] / 180) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {activeDayPlan.blocks.map((block, idx) => {
            const isBreak = block.type === 'break';
            return (
              <div
                key={idx}
                className={`rounded-xl border p-4 transition-colors ${
                  isBreak
                    ? 'border-dashed border-line bg-subtle/40'
                    : 'border-line bg-card hover:border-line-strong'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono-num text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 ${
                        isBreak
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : block.type === 'exam'
                            ? 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                            : 'bg-accent-soft text-accent'
                      }`}
                    >
                      {block.durationMin} мин
                    </span>
                    <div>
                      <div className="font-semibold text-sm text-ink">{block.label}</div>
                      <p className="text-xs text-muted mt-0.5">{block.note}</p>
                    </div>
                  </div>
                </div>

                {block.ticketIds && block.ticketIds.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-line flex flex-wrap gap-2">
                    {block.ticketIds.map((tid) => {
                      const t = ALL_TICKETS.find((x) => x.id === tid);
                      if (!t) return null;
                      const st = progress.statuses[t.id] ?? 'new';
                      const sec = SECTION_META[t.section];
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => onOpenTicket(t.id)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-subtle hover:bg-card hover:border-blue-400 text-xs sm:text-sm font-medium text-ink transition-colors"
                        >
                          <span className={`w-2 h-2 rounded-full ${STATUS_STYLE[st].dot}`} />
                          <span className="font-mono-num font-bold text-accent">№{t.id}</span>
                          <span>{t.shortTitle}</span>
                          <span className={`text-[10px] font-medium ${sec.textClass}`}>
                            {t.minutes}м
                          </span>
                          {st === 'done' && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {block.type === 'warmup' && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => onOpenTab('practice')}
                      className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
                    >
                      Открыть Флеш-карточки <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {block.type === 'exam' && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => onOpenTab('exam')}
                      className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
                    >
                      Запустить симулятор экзамена <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom grid: Official Rubric for 4 + Reserve 5 tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2 mb-1">
            <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Критерии ЮУрГУ (экзамен: 1 теория + 1 задача)
          </h2>
          <p className="text-xs text-muted mb-4">
            40 минут на подготовку, 15 минут на устный ответ (преп. Иванова Е.В.)
          </p>
          <div className="space-y-3">
            {OFFICIAL_CRITERIA.map((c) => (
              <div
                key={c.grade}
                className={`rounded-xl border p-3.5 ${
                  c.grade === 4
                    ? 'border-blue-300 bg-accent-soft/60 dark:border-blue-500/40'
                    : 'border-line bg-subtle/40'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-sm text-ink mb-1">
                  <Target
                    className={`w-4 h-4 ${
                      c.grade === 5
                        ? 'text-emerald-500'
                        : c.grade === 4
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-amber-500'
                    }`}
                  />
                  {c.title}
                </div>
                <p className="text-xs text-muted leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-card p-5 md:p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-ink mb-1">
            5 запасных билетов (почему не в ТОП-20)
          </h2>
          <p className="text-xs text-muted mb-4">
            Они тоже полностью разобраны! Можешь глянуть их за 15 минут в конце или поменять местами в «Мои 20 билетов».
          </p>
          <div className="space-y-2.5">
            {reserveTickets.map((t) => {
              const st = progress.statuses[t.id] ?? 'new';
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onOpenTicket(t.id)}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-line bg-subtle/40 hover:bg-subtle transition-colors"
                >
                  <span className="font-mono-num text-xs font-bold px-2 py-1 rounded bg-card border border-line text-muted shrink-0">
                    №{t.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink truncate">{t.shortTitle}</div>
                    <div className="text-xs text-muted truncate">
                      {t.overlap50.length === 0
                        ? 'Нет прямого дубля в списке 50'
                        : `Пересекается с #${t.overlap50.join(', ')} из 50`}
                      {' · '}
                      {t.minutes} мин
                    </div>
                  </div>
                  <span className={`text-xs font-medium shrink-0 ${STATUS_STYLE[st].text}`}>
                    {STATUS_STYLE[st].label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
