/** Демо-лоты (заявки пациентов) для ленты врача. Позже придут из Supabase. */

export type Specialization =
  | 'Терапия'
  | 'Хирургия'
  | 'Ортопедия'
  | 'Ортодонтия'
  | 'Гигиена';

export type Lot = {
  id: string;
  city: string;
  title: string; // обезличенное описание
  specialization: Specialization;
  complexity: 'low' | 'medium' | 'high';
  aiSummary: string;
  manipulations: string[];
  photosCount: number;
  medianPrice: number; // текущий анонимный ориентир
  offersCount: number;
  hoursLeft: number;
  urgent: boolean;
  hasCT?: boolean; // пациент приложил КТ / панорамный снимок
};

export const LOTS: Lot[] = [
  {
    id: 'l1',
    city: 'Казань',
    title: 'Кариес дентина, зуб 4.6',
    specialization: 'Терапия',
    complexity: 'medium',
    aiSummary: 'Глубокое поражение дентина, вероятна гиперчувствительность.',
    manipulations: ['Лечение кариеса', 'Пломба', 'Рентген'],
    photosCount: 4,
    medianPrice: 6500,
    offersCount: 3,
    hoursLeft: 22,
    urgent: true,
  },
  {
    id: 'l2',
    city: 'Казань',
    title: 'Имплантация в области 2.1',
    specialization: 'Хирургия',
    complexity: 'high',
    aiSummary: 'Отсутствует зуб, показана имплантация с последующей коронкой.',
    manipulations: ['Консультация хирурга', 'Имплантация', 'Коронка'],
    photosCount: 5,
    medianPrice: 42000,
    offersCount: 5,
    hoursLeft: 40,
    urgent: false,
    hasCT: true,
  },
  {
    id: 'l3',
    city: 'Москва',
    title: 'Эстетика: исправление улыбки',
    specialization: 'Ортодонтия',
    complexity: 'medium',
    aiSummary: 'Неровный зубной ряд, возможны элайнеры или виниры.',
    manipulations: ['Консультация ортодонта', 'Элайнеры / виниры'],
    photosCount: 3,
    medianPrice: 38000,
    offersCount: 2,
    hoursLeft: 47,
    urgent: false,
  },
  {
    id: 'l4',
    city: 'Казань',
    title: 'Профессиональная гигиена',
    specialization: 'Гигиена',
    complexity: 'low',
    aiSummary: 'Зубной налёт и камень, показана ультразвуковая чистка.',
    manipulations: ['Ультразвук', 'Air Flow', 'Полировка'],
    photosCount: 3,
    medianPrice: 5200,
    offersCount: 4,
    hoursLeft: 12,
    urgent: true,
  },
];

export function getLot(id?: string): Lot | undefined {
  return LOTS.find((l) => l.id === id);
}

export const COMPLEXITY_LABEL: Record<Lot['complexity'], string> = {
  low: 'низкая',
  medium: 'средняя',
  high: 'высокая',
};
