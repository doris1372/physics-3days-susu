import React, { useEffect, useMemo, useState } from 'react';
import {
  Atom,
  BookMarked,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { CheatSheetView } from './components/CheatSheetView';
import { DashboardView } from './components/DashboardView';
import { ExamSimView } from './components/ExamSimView';
import { FocusTimer } from './components/FocusTimer';
import { PracticeView } from './components/PracticeView';
import { TicketStudyView } from './components/TicketStudyView';
import { ALL_TICKETS, SECTION_META, getTicketById } from './data/tickets';
import { useStudyStore } from './hooks/useStudyStore';

type AppTab = 'dashboard' | 'tickets' | 'practice' | 'exam' | 'cheatsheet';

export const App: React.FC = () => {
  const {
    progress,
    setTicketStatus,
    setLastTicketId,
    setTicketNote,
    toggleCore20Ticket,
    resetCore20Default,
    recordFlashcard,
    recordQuizAnswer,
    addStudyMinutes,
    setActiveDay,
    addMockExam,
    toggleTheme,
  } = useStudyStore();

  const [tab, setTab] = useState<AppTab>('dashboard');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const activeTicket = getTicketById(progress.lastTicketId) ?? ALL_TICKETS[0];

  const openTicket = (id: number) => {
    setLastTicketId(id);
    setTab('tickets');
    setSearchOpen(false);
    setQuery('');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TICKETS;
    return ALL_TICKETS.filter((t) => {
      if (`${t.id}` === q || `№${t.id}` === q) return true;
      const haystack = [
        t.title,
        t.shortTitle,
        t.essence30s,
        ...t.formulas.map((f) => `${f.title} ${f.plainMeaning}`),
        ...t.theory.flatMap((b) => [b.heading, ...b.points]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const navItems: { id: AppTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'План 3 дня', shortLabel: 'План', icon: <Compass className="w-4 h-4" /> },
    { id: 'tickets', label: 'Билеты', shortLabel: 'Билеты', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'practice', label: 'Практика', shortLabel: 'Практика', icon: <Layers className="w-4 h-4" /> },
    { id: 'exam', label: 'Экзамен', shortLabel: 'Экзамен', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'cheatsheet', label: 'Шпаргалка', shortLabel: 'Шпоры', icon: <BookMarked className="w-4 h-4" /> },
  ];

  const doneCoreCount = progress.core20Ids.filter((id) => progress.statuses[id] === 'done').length;

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-card/90 backdrop-blur-md no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setTab('dashboard')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <Atom className="w-5 h-5" />
            </span>
            <div className="leading-tight hidden sm:block">
              <div className="font-display font-extrabold text-sm text-ink tracking-tight">
                Физика за 3 дня
              </div>
              <div className="text-[11px] text-muted font-mono-num">
                {doneCoreCount}/20 на «4» · ЮУрГУ
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-xl border border-line bg-subtle/70 p-1">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-card text-accent shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-card hover:bg-subtle text-sm text-muted hover:text-ink transition-colors"
              aria-label="Поиск по билетам"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline text-xs">Поиск (Ctrl+K)</span>
            </button>

            <FocusTimer
              activeDay={progress.activeDay}
              dailyMinutes={progress.dailyMinutes[progress.activeDay]}
              onAddMinutes={addStudyMinutes}
            />

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-line bg-card hover:bg-subtle text-muted hover:text-ink transition-colors"
              aria-label="Переключить тему"
            >
              {progress.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-10">
        {tab === 'dashboard' && (
          <DashboardView
            progress={progress}
            onOpenTicket={openTicket}
            onOpenTab={setTab}
            onSetActiveDay={setActiveDay}
            onToggleCore20={toggleCore20Ticket}
            onResetCore20={resetCore20Default}
          />
        )}

        {tab === 'tickets' && (
          <TicketStudyView
            ticket={activeTicket}
            status={progress.statuses[activeTicket.id] ?? 'new'}
            note={progress.notes[activeTicket.id] ?? ''}
            isCore20={progress.core20Ids.includes(activeTicket.id)}
            onSelectTicket={(id) => setLastTicketId(id)}
            onSetStatus={setTicketStatus}
            onSetNote={setTicketNote}
            onQuizResult={recordQuizAnswer}
            core20Ids={progress.core20Ids}
            statuses={progress.statuses}
          />
        )}

        {tab === 'practice' && (
          <PracticeView
            progress={progress}
            onRecordFlashcard={recordFlashcard}
            onRecordQuiz={recordQuizAnswer}
            onOpenTicket={openTicket}
          />
        )}

        {tab === 'exam' && (
          <ExamSimView
            progress={progress}
            onSaveMock={(ticketId, mode, grade, timeSpentSec) =>
              addMockExam({ ticketId, mode, grade, timeSpentSec })
            }
            onOpenTicket={openTicket}
          />
        )}

        {tab === 'cheatsheet' && (
          <CheatSheetView core20Ids={progress.core20Ids} onOpenTicket={openTicket} />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-card/95 backdrop-blur-md no-print">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                  active ? 'text-accent' : 'text-muted'
                }`}
              >
                {item.icon}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Search Modal (Ctrl+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 no-print"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-line bg-card shadow-2xl overflow-hidden animate-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
              <Search className="w-4 h-4 text-muted shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найди тему, формулу или номер билета (напр. Кулон, КПД, 8)..."
                className="flex-1 bg-transparent text-sm text-ink placeholder:text-muted outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-md text-muted hover:text-ink"
                aria-label="Закрыть поиск"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {searchResults.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted">
                  Ничего не найдено — попробуй другое слово!
                </div>
              ) : (
                searchResults.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => openTicket(t.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-subtle text-left transition-colors"
                  >
                    <span className="font-mono-num text-xs font-bold px-2 py-1 rounded bg-accent-soft text-accent shrink-0">
                      №{t.id}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-ink truncate">
                        {t.shortTitle}
                      </div>
                      <div className="text-xs text-muted truncate">{t.title}</div>
                    </div>
                    <span className={`text-[10px] font-medium shrink-0 ${SECTION_META[t.section].textClass}`}>
                      {SECTION_META[t.section].short}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
