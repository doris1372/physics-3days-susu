import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

interface FocusTimerProps {
  activeDay: 1 | 2 | 3;
  dailyMinutes: number;
  onAddMinutes: (day: 1 | 2 | 3, deltaMin: number) => void;
}

const PRESETS = [
  { label: '50 мин', sec: 50 * 60 },
  { label: '25 мин', sec: 25 * 60 },
  { label: '10 мин', sec: 10 * 60 },
];

export const FocusTimer: React.FC<FocusTimerProps> = ({
  activeDay,
  dailyMinutes,
  onAddMinutes,
}) => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS[0].sec);
  const [running, setRunning] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        const next = prev - 1;
        // Log every completed minute into the active day tracker
        if (next % 60 === 0 && next < PRESETS[presetIdx].sec) {
          onAddMinutes(activeDay, 1);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, activeDay, onAddMinutes, presetIdx]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    setSecondsLeft(PRESETS[idx].sec);
    setRunning(false);
  };

  return (
    <div className="relative no-print">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
          running
            ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
            : 'border-line bg-card text-ink hover:bg-subtle'
        }`}
        aria-label="Таймер фокуса"
      >
        <Timer className={`w-4 h-4 ${running ? 'animate-pulse' : 'text-muted'}`} />
        <span className="font-mono-num">{formatted}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-line bg-card p-4 shadow-xl z-50 animate-enter">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Таймер спринта
            </span>
            <span className="text-xs font-mono-num text-accent">
              День {activeDay}: {dailyMinutes}/180 мин
            </span>
          </div>

          <div className="text-center font-mono-num text-3xl font-semibold tracking-tight text-ink mb-3">
            {formatted}
          </div>

          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {PRESETS.map((p, i) => (
              <button
                key={p.label}
                type="button"
                onClick={() => selectPreset(i)}
                className={`py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  presetIdx === i
                    ? 'border-blue-500 bg-accent-soft text-accent'
                    : 'border-line bg-subtle text-muted hover:text-ink'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Пауза' : 'Старт'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(PRESETS[presetIdx].sec);
              }}
              className="p-2 rounded-lg border border-line hover:bg-subtle text-muted hover:text-ink transition-colors"
              aria-label="Сбросить таймер"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-line flex items-center justify-between text-xs text-muted">
            <span>Добавить вручную:</span>
            <button
              type="button"
              onClick={() => onAddMinutes(activeDay, 15)}
              className="px-2 py-1 rounded bg-subtle hover:bg-accent-soft hover:text-accent font-medium transition-colors"
            >
              +15 мин
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
