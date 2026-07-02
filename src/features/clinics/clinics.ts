/** Клиники для карты и геопоиска. Позже — из Supabase + реальная геолокация. */

export type Clinic = {
  id: string;
  name: string;
  address: string;
  district: string;
  distanceKm: number;
  etaMin: number;
  rating: number;
  load: 'low' | 'medium' | 'high'; // загруженность
  parking: boolean;
  // Нормализованные координаты для схематичной карты (0..1)
  x: number;
  y: number;
};

export const CLINICS: Clinic[] = [
  { id: 'o1', name: 'Клиника «Дентал-Люкс»', address: 'ул. Баумана, 12', district: 'Вахитовский', distanceKm: 1.2, etaMin: 6, rating: 4.9, load: 'low', parking: true, x: 0.32, y: 0.4 },
  { id: 'o2', name: 'Стоматология «Жемчуг»', address: 'пр. Победы, 45', district: 'Советский', distanceKm: 2.4, etaMin: 11, rating: 4.7, load: 'medium', parking: true, x: 0.6, y: 0.28 },
  { id: 'o3', name: 'Центр «Улыбка+»', address: 'ул. Кремлёвская, 8', district: 'Вахитовский', distanceKm: 3.1, etaMin: 15, rating: 4.8, load: 'high', parking: false, x: 0.48, y: 0.62 },
  { id: 'o4', name: 'Кабинет доктора Сидоровой', address: 'ул. Достоевского, 30', district: 'Ново-Савиновский', distanceKm: 4.0, etaMin: 18, rating: 4.6, load: 'low', parking: true, x: 0.75, y: 0.55 },
  { id: 'o5', name: 'Клиника «Витастом»', address: 'ул. Гагарина, 5', district: 'Московский', distanceKm: 5.2, etaMin: 22, rating: 4.5, load: 'medium', parking: false, x: 0.2, y: 0.72 },
];

export const LOAD_LABEL: Record<Clinic['load'], string> = {
  low: 'свободно',
  medium: 'средняя загрузка',
  high: 'высокая загрузка',
};

export const LOAD_COLOR: Record<Clinic['load'], string> = {
  low: '#16A34A',
  medium: '#F59E0B',
  high: '#DC2626',
};
