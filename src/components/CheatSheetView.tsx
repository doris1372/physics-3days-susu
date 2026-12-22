import React, { useState } from 'react';
import { BookMarked, Printer, Table } from 'lucide-react';
import { CONSTANTS_LIST, SI_PREFIXES } from '../data/flashcardsAndGames';
import { EXTRA_30_TOPICS, QUESTIONS_50 } from '../data/questions50';
import { ALL_TICKETS, SECTION_META } from '../data/tickets';
import type { SectionId } from '../types';
import { Formula } from './Formula';

interface CheatSheetViewProps {
  core20Ids: number[];
  onOpenTicket: (id: number) => void;
}

type SheetTab = 'formulas' | 'si' | 'map50';

const SECTIONS: SectionId[] = ['mechanics', 'thermo', 'electrostatics', 'current'];

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({ core20Ids, onOpenTicket }) => {
  const [subTab, setSubTab] = useState<SheetTab>('formulas');

  return (
    <div className="space-y-6 animate-enter">
      <section className="rounded-2xl border border-line bg-card p-5 shadow-sm no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink">
              Единая шпаргалка и карта 50 вопросов
            </h1>
            <p className="text-sm text-muted">
              Все главные формулы, таблица СИ и полная сверка обоих прикреплённых списков (25 билетов ↔ 50 вопросов).
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-subtle hover:bg-card text-sm font-semibold text-ink transition-colors self-start"
          >
            <Printer className="w-4 h-4 text-accent" />
            Распечатать A4
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'formulas' as const, label: 'Все формулы (20+5)', icon: <BookMarked className="w-4 h-4" /> },
            { id: 'si' as const, label: 'Приставки СИ и постоянные', icon: <Table className="w-4 h-4" /> },
            { id: 'map50' as const, label: 'Карта 50 вопросов (скриншоты)', icon: <BookMarked className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                subTab === t.id
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-line bg-subtle text-muted hover:text-ink'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* Printable Title (only visible in print mode) */}
      <div className="hidden print-only mb-4 border-b pb-2">
        <h1 className="text-xl font-bold">Шпаргалка по физике — ЮУрГУ МпК (Билеты №1–№25)</h1>
      </div>

      {/* TAB 1: ALL FORMULAS */}
      {subTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECTIONS.map((secId) => {
            const meta = SECTION_META[secId];
            const secTickets = ALL_TICKETS.filter((t) => t.section === secId);
            return (
              <section
                key={secId}
                className="rounded-2xl border border-line bg-card p-5 shadow-sm print-break-avoid space-y-4"
              >
                <div className="flex items-center gap-2.5 border-b border-line pb-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${meta.dotColor}`} />
                  <h2 className="font-display text-lg font-bold text-ink">{meta.name}</h2>
                </div>

                <div className="space-y-3">
                  {secTickets.map((t) => {
                    const inCore = core20Ids.includes(t.id);
                    const coreFormulas = t.formulas.filter((f) => f.isCore);
                    const list = coreFormulas.length > 0 ? coreFormulas : t.formulas;
                    return (
                      <div key={t.id} className="space-y-1.5 pb-2.5 border-b border-line last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenTicket(t.id)}
                            className="text-xs font-bold text-ink hover:text-accent text-left"
                          >
                            <span className="font-mono-num text-accent mr-1.5">№{t.id}</span>
                            {t.shortTitle}
                          </button>
                          {!inCore && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-subtle text-muted">
                              запас
                            </span>
                          )}
                        </div>
                        <div className="space-y-1.5">
                          {list.map((f) => (
                            <div
                              key={f.id}
                              className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-subtle/55 text-xs"
                            >
                              <span className="text-muted">{f.title}:</span>
                              <span className="text-ink font-medium overflow-x-auto max-w-full">
                                <Formula latex={f.latex} />
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: SI & CONSTANTS */}
      {subTab === 'si' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section className="rounded-2xl border border-line bg-card p-5 shadow-sm overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-ink mb-3">
              Главные приставки СИ (перевод в задачах)
            </h2>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase text-muted">
                  <th className="py-2 pr-3">Знак</th>
                  <th className="py-2 pr-3">Название</th>
                  <th className="py-2 pr-3">Множитель</th>
                  <th className="py-2">Пример</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SI_PREFIXES.map((p) => (
                  <tr key={p.symbol}>
                    <td className="py-2.5 pr-3 font-mono-num font-bold text-accent">{p.symbol}</td>
                    <td className="py-2.5 pr-3 text-ink">{p.name}</td>
                    <td className="py-2.5 pr-3 font-mono-num font-semibold text-ink">{p.factor}</td>
                    <td className="py-2.5 text-xs text-muted">{p.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 p-3 text-xs text-ink space-y-1">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                Золотые шпаргалки перевода:
              </div>
              <div>• <strong>км/ч → м/с</strong>: дели на <strong>3,6</strong> (36→10, 72→20, 108→30)</div>
              <div>• <strong>°C → К</strong>: прибавь <strong>273</strong> (27 °C = 300 К)</div>
              <div>• <strong>1 л = 10⁻³ м³</strong> · <strong>1 см² = 10⁻⁴ м²</strong> · <strong>1 мм² = 10⁻⁶ м²</strong></div>
              <div>• <strong>1 кВт·ч = 3,6·10⁶ Дж</strong> · <strong>M(г/моль) × 10⁻³ = кг/моль</strong></div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-card p-5 shadow-sm overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-ink mb-3">
              Физические постоянные
            </h2>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase text-muted">
                  <th className="py-2 pr-3">Буква</th>
                  <th className="py-2 pr-3">Величина</th>
                  <th className="py-2">Значение</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CONSTANTS_LIST.map((c) => (
                  <tr key={c.symbol}>
                    <td className="py-2.5 pr-3 font-bold text-accent">
                      <Formula latex={c.symbol} />
                    </td>
                    <td className="py-2.5 pr-3 text-ink">{c.name}</td>
                    <td className="py-2.5 font-mono-num text-xs font-semibold text-ink">
                      {c.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* TAB 3: CROSSWALK 50 QUESTIONS */}
      {subTab === 'map50' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-card p-5 shadow-sm">
            <h2 className="font-display text-lg font-bold text-ink mb-1">
              2 лишние темы из списка 30 вопросов ЮУрГУ (нет в билетах №1–25)
            </h2>
            <p className="text-xs text-muted mb-3">
              В присланном перечне теоретических вопросов было 30 тем, а билетов — 25. Вот блиц-справка по №29 и №30 на всякий случай!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {EXTRA_30_TOPICS.map((et) => (
                <div key={et.num} className="rounded-xl border border-line bg-subtle/50 p-4 space-y-2">
                  <div className="font-bold text-sm text-ink">
                    <span className="font-mono-num text-accent mr-1.5">Тема #{et.num}</span>
                    {et.title}
                  </div>
                  <p className="text-xs text-ink/90 leading-relaxed">{et.essence}</p>
                  {et.formula && (
                    <div className="text-xs bg-card border border-line rounded-lg px-2.5 py-1.5 inline-block">
                      <Formula latex={et.formula} />
                    </div>
                  )}
                  <div className="text-[11px] text-muted">Примеры: {et.example}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-card p-5 shadow-sm overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-ink mb-1">
              Полная карта листа «50 вопросов промежуточной аттестации»
            </h2>
            <p className="text-xs text-muted mb-4">
              Почти вся первая половина (1–30) полностью покрывается твоими билетами №1–№25! А для вопросов 31–50 (и 4 пропущенных вначале) добавлены 1-минутные блиц-карточки — если вдруг спросят что-то из этого списка.
            </p>

            <div className="space-y-2">
              {QUESTIONS_50.map((q) => {
                const covered = q.mappedTickets.length > 0;
                return (
                  <div
                    key={q.num}
                    className={`rounded-xl border p-3.5 ${
                      covered
                        ? 'border-emerald-200/80 bg-emerald-50/35 dark:border-emerald-500/20 dark:bg-emerald-500/5'
                        : 'border-line bg-subtle/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="text-sm font-semibold text-ink">
                        <span className="font-mono-num text-accent mr-2">#{q.num}</span>
                        {q.title}
                      </div>
                      {covered ? (
                        <div className="flex flex-wrap gap-1.5 shrink-0">
                          {q.mappedTickets.map((tid) => (
                            <button
                              key={tid}
                              type="button"
                              onClick={() => onOpenTicket(tid)}
                              className="text-[11px] font-mono-num font-bold px-2 py-0.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                            >
                              Билет №{tid}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-card border border-line text-muted shrink-0">
                          Блиц-справка
                        </span>
                      )}
                    </div>

                    {!covered && q.blitzEssence && (
                      <div className="mt-2 pt-2 border-t border-line/70 text-xs text-muted space-y-1.5">
                        <p className="text-ink/90 leading-relaxed">{q.blitzEssence}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {q.blitzFormula && (
                            <span className="px-2 py-1 rounded bg-card border border-line text-ink">
                              <Formula latex={q.blitzFormula} />
                            </span>
                          )}
                          {q.blitzExample && (
                            <span className="text-[11px] text-muted">
                              Пример: {q.blitzExample}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
