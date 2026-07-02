/** Демо: ближайшие доступные врачи для срочного приёма. Позже — из Supabase + геолокация. */

export type UrgentDoctor = {
  id: string;
  name: string;
  clinic: string;
  distanceKm: number;
  etaMin: number; // время в пути
  nextSlot: string; // ближайшее окно
  rating: number;
  reviews: number;
};

export const URGENT_DOCTORS: UrgentDoctor[] = [
  { id: 'u1', name: 'Доктор Иванова М.А.', clinic: 'Клиника «Дентал-Люкс»', distanceKm: 1.2, etaMin: 6, nextSlot: 'сегодня 15:30', rating: 4.9, reviews: 312 },
  { id: 'u2', name: 'Доктор Петров С.В.', clinic: 'Стоматология «Жемчуг»', distanceKm: 2.4, etaMin: 11, nextSlot: 'сегодня 16:15', rating: 4.7, reviews: 188 },
  { id: 'u3', name: 'Доктор Сидорова А.В.', clinic: 'Центр «Улыбка+»', distanceKm: 3.1, etaMin: 15, nextSlot: 'сегодня 17:00', rating: 4.8, reviews: 421 },
];

export const PAIN_COMPLAINTS = [
  { id: 'sharp', label: 'Сильная острая боль', emoji: '⚡' },
  { id: 'flux', label: 'Флюс / отёк', emoji: '🤕' },
  { id: 'trauma', label: 'Травма зуба', emoji: '🦷' },
  { id: 'lost', label: 'Выпала пломба / коронка', emoji: '🕳️' },
  { id: 'bleeding', label: 'Кровотечение', emoji: '🩸' },
  { id: 'other', label: 'Другое', emoji: '❓' },
];
