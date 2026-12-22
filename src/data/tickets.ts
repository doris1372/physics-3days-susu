import type { SectionId, StudyDayPlan, Ticket } from '../types';
import { ticketsPart1 } from './ticketsPart1';
import { ticketsPart2 } from './ticketsPart2';
import { ticketsPart3 } from './ticketsPart3';
import { ticketsPart4 } from './ticketsPart4';

export const ALL_TICKETS: Ticket[] = [
  ...ticketsPart1,
  ...ticketsPart2,
  ...ticketsPart3,
  ...ticketsPart4,
];

export const DEFAULT_CORE_20_IDS: number[] = ALL_TICKETS.filter((t) => t.isDefaultCore20).map(
  (t) => t.id
);

export const RESERVE_5_IDS: number[] = ALL_TICKETS.filter((t) => !t.isDefaultCore20).map(
  (t) => t.id
);

export const SECTION_META: Record<
  SectionId,
  { name: string; short: string; badgeClass: string; dotColor: string; softBg: string; textClass: string; strokeColor: string }
> = {
  mechanics: {
    name: 'Механика',
    short: 'Механика',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
    dotColor: 'bg-indigo-500',
    softBg: 'bg-indigo-50/70 dark:bg-indigo-500/10',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    strokeColor: '#4f46e5',
  },
  thermo: {
    name: 'МКТ и термодинамика',
    short: 'МКТ / Термо',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    dotColor: 'bg-amber-500',
    softBg: 'bg-amber-50/70 dark:bg-amber-500/10',
    textClass: 'text-amber-600 dark:text-amber-400',
    strokeColor: '#d97706',
  },
  electrostatics: {
    name: 'Электростатика',
    short: 'Электростатика',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
    dotColor: 'bg-violet-500',
    softBg: 'bg-violet-50/70 dark:bg-violet-500/10',
    textClass: 'text-violet-600 dark:text-violet-400',
    strokeColor: '#7c3aed',
  },
  current: {
    name: 'Постоянный ток',
    short: 'Ток',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
    dotColor: 'bg-teal-500',
    softBg: 'bg-teal-50/70 dark:bg-teal-500/10',
    textClass: 'text-teal-600 dark:text-teal-400',
    strokeColor: '#0d9488',
  },
};

export const STUDY_PLAN: StudyDayPlan[] = [
  {
    day: 1,
    title: 'День 1 — Механика с нуля + вход в МКТ',
    subtitle: '7 билетов · 180 минут (3 часа) · Самые наглядные и понятные темы',
    totalMinutes: 180,
    blocks: [
      {
        label: 'Спринт 1: Кинематика и Ньютон',
        durationMin: 50,
        type: 'learn',
        ticketIds: [1, 2, 3],
        note: 'Пойми путь/перемещение, ускорение и 3 закона Ньютона — вслух перескажи каждый за 60 секунд.',
      },
      {
        label: 'Перерыв (глаза от экрана!)',
        durationMin: 10,
        type: 'break',
        note: 'Вода, разминка, посмотри вдаль. Можно включить озвучку билета №1–3.',
      },
      {
        label: 'Спринт 2: Силы, работа и законы сохранения',
        durationMin: 50,
        type: 'learn',
        ticketIds: [4, 5, 6],
        note: 'Главные хиты: Гук, трение, вес в лифте, импульс и энергия. Обязательно прорешай 1 задачу в каждом!',
      },
      {
        label: 'Перерыв',
        durationMin: 10,
        type: 'break',
        note: 'Лёгкий перекус и 5 минут без телефона.',
      },
      {
        label: 'Спринт 3: Старт МКТ + Закрепление Дня 1',
        durationMin: 50,
        type: 'practice',
        ticketIds: [7],
        note: 'Выучи простой билет №7 (12 мин), затем прогони Флеш-карточки и Квиз по билетам Дня 1!',
      },
      {
        label: 'Финальный опрос',
        durationMin: 10,
        type: 'exam',
        note: 'Поставь статус каждому билету 1–7 («Тяжело / На 3 / Сдам на 4»).',
      },
    ],
  },
  {
    day: 2,
    title: 'День 2 — Газы, термодинамика, жидкости и заряд',
    subtitle: '7 билетов · 180 минут (3 часа) · Самые «бальные» формулы на 4',
    totalMinutes: 180,
    blocks: [
      {
        label: 'Разминка: Быстрый повтор Дня 1',
        durationMin: 15,
        type: 'warmup',
        note: 'Открой «Практику → Флеш-карточки» и проверь, что помнишь билеты №1–7.',
      },
      {
        label: 'Спринт 1: Газы и термодинамика',
        durationMin: 55,
        type: 'learn',
        ticketIds: [8, 9, 10],
        note: 'Три связанных билета: pV = νRT → U и A → Q = ΔU + A. Всюду переводим °C в Кельвины!',
      },
      {
        label: 'Перерыв',
        durationMin: 10,
        type: 'break',
        note: 'Отдохни. Если устал — перерисуй на листочке 3 графика изопроцессов.',
      },
      {
        label: 'Спринт 2: Двигатели, влажность, капилляры',
        durationMin: 45,
        type: 'learn',
        ticketIds: [11, 12, 13],
        note: 'Супер-жизненные билеты: КПД Карно, психрометр, капли и капилляры.',
      },
      {
        label: 'Перерыв',
        durationMin: 10,
        type: 'break',
        note: 'Короткая пауза, стакан воды.',
      },
      {
        label: 'Спринт 3: Закон Кулона + Тренажёр СИ',
        durationMin: 45,
        type: 'practice',
        ticketIds: [15],
        note: 'Открой дверь в электричество (билет №15), а затем пройди «Тренажёр перевода в СИ» и квиз по Дню 2!',
      },
    ],
  },
  {
    day: 3,
    title: 'День 3 — Поле, цепи и генеральная репетиция',
    subtitle: '6 билетов + симулятор экзамена · 180 минут (3 часа)',
    totalMinutes: 180,
    blocks: [
      {
        label: 'Разминка: «Слабые места» Дней 1–2',
        durationMin: 15,
        type: 'warmup',
        note: 'Повтори карточки со статусом «Тяжело» и таблицу формул.',
      },
      {
        label: 'Спринт 1: Поле, потенциал и конденсатор',
        durationMin: 55,
        type: 'learn',
        ticketIds: [16, 17, 19],
        note: 'Выучи логичную цепочку: E = F/q → U = A/q = Ed → C = q/U и W = CU²/2.',
      },
      {
        label: 'Перерыв',
        durationMin: 10,
        type: 'break',
        note: 'Прогуляйся по комнате, разомни спину и шею.',
      },
      {
        label: 'Спринт 2: Постоянный ток (вся классика задач!)',
        durationMin: 55,
        type: 'learn',
        ticketIds: [20, 21, 22],
        note: 'Закон Ома для участка и полной цепи, соединения резисторов и Джоуль—Ленц.',
      },
      {
        label: 'Перерыв',
        durationMin: 10,
        type: 'break',
        note: 'Глубокий вдох — все 20 билетов изучены!',
      },
      {
        label: 'Финальный прогон: Экзамен + Конструктор формул',
        durationMin: 35,
        type: 'exam',
        note: 'Вытяни 3 случайных билета в «Экзамене», ответь за 5 мин каждый, сверься с критериями на «4»!',
      },
    ],
  },
];

export const OFFICIAL_CRITERIA = [
  {
    grade: 5,
    title: 'Оценка «5»',
    color: 'emerald',
    text: 'Полное понимание сущности явлений, точные определения, формулы, единицы, чертежи и графики; свой план ответа, свежие примеры, межпредметные связи и задача без единой ошибки.',
  },
  {
    grade: 4,
    title: 'Оценка «4» (твоя цель!)',
    color: 'blue',
    text: 'Те же правильные основы, определения, формулы и графики, НО допустимо без собственного плана, новых примеров и сложных связей. В задаче разрешена 1 ошибка или до 2 недочётов, если исправляешь их сам или с подсказкой.',
  },
  {
    grade: 3,
    title: 'Оценка «3»',
    color: 'amber',
    text: 'Есть отдельные пробелы, формулы знаешь, но путаешься, как выразить нужную букву; до 1 грубой ошибки и 2 недочётов в задаче.',
  },
];

export function getTicketById(id: number): Ticket | undefined {
  return ALL_TICKETS.find((t) => t.id === id);
}
