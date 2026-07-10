/**
 * Данные клиник для новых экранов «фронт» (smiles-clinics / smiles-emergency-doctors).
 * Перенос содержимого карточек 1-в-1 из макетов.
 */
export type ClinicStatus = 'free' | 'mid' | 'busy';

export type FrontClinic = {
  id: string;
  name: string;
  addr: string;
  rating: string;
  eta: string; // «6 мин»
  parking: boolean;
  status: ClinicStatus;
  fav: boolean;
  slots: string[]; // свободные слоты сегодня
};

export const STATUS_LABEL: Record<ClinicStatus, string> = {
  free: 'свободно',
  mid: 'средняя',
  busy: 'загружено',
};

export const FRONT_CLINICS: FrontClinic[] = [
  {
    id: 'dental-lux',
    name: 'Клиника «Дентал-Люкс»',
    addr: 'ул. Баумана, 12 · Вахитовский · 1.2 км',
    rating: '4.9',
    eta: '6 мин',
    parking: true,
    status: 'free',
    fav: true,
    slots: ['15:30', '16:10', '17:00'],
  },
  {
    id: 'zhemchug',
    name: 'Стоматология «Жемчуг»',
    addr: 'пр. Победы, 45 · Советский · 2.4 км',
    rating: '4.7',
    eta: '11 мин',
    parking: true,
    status: 'mid',
    fav: false,
    slots: ['16:15', '17:40', '19:00'],
  },
  {
    id: 'ulybka',
    name: 'Центр «Улыбка+»',
    addr: 'ул. Кремлёвская, 8 · Вахитовский · 0.8 км',
    rating: '4.8',
    eta: '4 мин',
    parking: false,
    status: 'free',
    fav: false,
    slots: ['17:00', '18:20'],
  },
];
