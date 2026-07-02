/** Демо-данные для механик удержания (retention). Позже — из Supabase. */

export type Loyalty = {
  points: number;
  tier: string;
  nextTier: string;
  toNextTier: number;
};

export type TreatmentStage = {
  name: string;
  done: boolean;
  date?: string;
};

export type ActiveTreatment = {
  title: string;
  clinic: string;
  stages: TreatmentStage[];
};

export type HistoryItem = {
  title: string;
  clinic: string;
  date: string;
};

export type Reminder = {
  icon: string;
  text: string;
  due: string;
};

export const LOYALTY: Loyalty = {
  points: 350,
  tier: 'Серебро',
  nextTier: 'Золото',
  toNextTier: 150,
};

export const ACTIVE_TREATMENT: ActiveTreatment = {
  title: 'Имплантация 2.1',
  clinic: 'Центр «Улыбка+»',
  stages: [
    { name: 'Консультация и снимок', done: true, date: '12 июня' },
    { name: 'Установка импланта', done: true, date: '18 июня' },
    { name: 'Приживление (контроль)', done: false, date: 'ожидается' },
    { name: 'Установка коронки', done: false },
  ],
};

export const HISTORY: HistoryItem[] = [
  { title: 'Профессиональная гигиена', clinic: 'Клиника «Дентал-Люкс»', date: 'март 2026' },
  { title: 'Лечение кариеса 3.6', clinic: 'Стоматология «Жемчуг»', date: 'январь 2026' },
  { title: 'Отбеливание', clinic: 'Центр «Улыбка+»', date: 'ноябрь 2025' },
];

export const REMINDERS: Reminder[] = [
  { icon: '🪥', text: 'Пора на профессиональную гигиену', due: 'последняя была 4 мес назад' },
  { icon: '🔎', text: 'Профилактический осмотр', due: 'рекомендуется через 2 недели' },
];
