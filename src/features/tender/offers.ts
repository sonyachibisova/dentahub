/** Демо-предложения врачей для тендера. Позже придут из Supabase. */

export type Offer = {
  id: string;
  clinic: string;
  rating: number; // 0..5
  reviews: number;
  price: number; // ₽
  visits: number;
  durationDays: number;
  warrantyMonths: number;
  materials: string;
  verified: boolean;
};

const POOL: Offer[] = [
  { id: 'o1', clinic: 'Клиника «Дентал-Люкс»', rating: 4.9, reviews: 312, price: 24500, visits: 2, durationDays: 7, warrantyMonths: 24, materials: 'Имплантат Osstem', verified: true },
  { id: 'o2', clinic: 'Стоматология «Жемчуг»', rating: 4.7, reviews: 188, price: 21900, visits: 2, durationDays: 10, warrantyMonths: 18, materials: 'Пломба Filtek', verified: true },
  { id: 'o3', clinic: 'Центр «Улыбка+»', rating: 4.8, reviews: 421, price: 27800, visits: 3, durationDays: 14, warrantyMonths: 36, materials: 'Имплантат Nobel', verified: true },
  { id: 'o4', clinic: 'Доктор Сидорова А.В.', rating: 4.6, reviews: 96, price: 19500, visits: 2, durationDays: 9, warrantyMonths: 12, materials: 'Композит', verified: true },
  { id: 'o5', clinic: 'Клиника «Витастом»', rating: 4.5, reviews: 64, price: 17900, visits: 1, durationDays: 5, warrantyMonths: 12, materials: 'Стандарт', verified: false },
];

/** Медиана цен предложений (для анонимного ориентира). */
export function medianPrice(offers: Offer[]): number {
  if (offers.length === 0) return 0;
  const sorted = [...offers].map((o) => o.price).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

export function getOfferPool(): Offer[] {
  return POOL;
}
