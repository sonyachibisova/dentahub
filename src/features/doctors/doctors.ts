/** Профили врачей и система рейтинга. Позже — из Supabase. */

export type Review = {
  author: string;
  rating: number;
  text: string;
  date: string;
};

export type BeforeAfterCase = {
  title: string;
  tag: string; // краткое описание кейса
};

/** Критерии рейтинга (0–5), по фидбэку продукта. */
export type RatingBreakdown = {
  quality: number; // качество услуг
  reviews: number; // отзывы пациентов
  experience: number; // опыт работы
  procedures: number; // количество процедур
  response: number; // скорость ответа на заявки
  satisfaction: number; // удовлетворённость результатом
};

export type DoctorProfile = {
  id: string;
  name: string;
  clinic: string;
  specialization: string;
  experienceYears: number;
  proceduresCount: number;
  responseTime: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
  certificates: string[];
  breakdown: RatingBreakdown;
  cases: BeforeAfterCase[];
  reviews: Review[];
};

export const RATING_CRITERIA: { key: keyof RatingBreakdown; label: string }[] = [
  { key: 'quality', label: 'Качество услуг' },
  { key: 'satisfaction', label: 'Удовлетворённость результатом' },
  { key: 'reviews', label: 'Отзывы пациентов' },
  { key: 'experience', label: 'Опыт работы' },
  { key: 'procedures', label: 'Количество процедур' },
  { key: 'response', label: 'Скорость ответа' },
];

export const DOCTORS: Record<string, DoctorProfile> = {
  o1: {
    id: 'o1', name: 'Иванова Мария Александровна', clinic: 'Клиника «Дентал-Люкс»',
    specialization: 'Терапевт-стоматолог', experienceYears: 12, proceduresCount: 2400,
    responseTime: '~15 мин', verified: true, rating: 4.9, reviewsCount: 312,
    certificates: ['Диплом КГМУ, 2013', 'Сертификат по эндодонтии, 2019', 'Курс «Эстетическая реставрация», 2022'],
    breakdown: { quality: 4.9, reviews: 4.8, experience: 4.7, procedures: 5.0, response: 4.9, satisfaction: 4.9 },
    cases: [
      { title: 'Лечение глубокого кариеса 4.6', tag: 'Реставрация за 1 визит' },
      { title: 'Эстетическая реставрация фронта', tag: 'Композитные виниры' },
    ],
    reviews: [
      { author: 'Анна К.', rating: 5, text: 'Безболезненно и аккуратно, всё объяснила. Зуб как новый.', date: 'июнь 2026' },
      { author: 'Игорь П.', rating: 5, text: 'Пришёл с острой болью — приняли быстро, помогли.', date: 'май 2026' },
    ],
  },
  o2: {
    id: 'o2', name: 'Смирнов Дмитрий Олегович', clinic: 'Стоматология «Жемчуг»',
    specialization: 'Терапевт-стоматолог', experienceYears: 8, proceduresCount: 1500,
    responseTime: '~25 мин', verified: true, rating: 4.7, reviewsCount: 188,
    certificates: ['Диплom КФУ, 2017', 'Сертификат по терапии, 2020'],
    breakdown: { quality: 4.7, reviews: 4.6, experience: 4.4, procedures: 4.5, response: 4.5, satisfaction: 4.7 },
    cases: [{ title: 'Лечение пульпита 3.6', tag: 'Каналы под микроскопом' }],
    reviews: [
      { author: 'Мария С.', rating: 5, text: 'Спокойный, внимательный. Цена совпала со сметой.', date: 'июнь 2026' },
      { author: 'Олег Т.', rating: 4, text: 'Всё хорошо, немного подождал в очереди.', date: 'апрель 2026' },
    ],
  },
  o3: {
    id: 'o3', name: 'Кузнецова Елена Сергеевна', clinic: 'Центр «Улыбка+»',
    specialization: 'Хирург-имплантолог', experienceYears: 15, proceduresCount: 3100,
    responseTime: '~10 мин', verified: true, rating: 4.8, reviewsCount: 421,
    certificates: ['Диплом ММА им. Сеченова, 2010', 'Имплантология Nobel Biocare, 2018', 'Костная пластика, 2021'],
    breakdown: { quality: 4.9, reviews: 4.8, experience: 5.0, procedures: 4.9, response: 4.8, satisfaction: 4.8 },
    cases: [
      { title: 'Имплантация 2.1 + коронка', tag: 'Имплантат Nobel Active' },
      { title: 'Синус-лифтинг + 2 импланта', tag: 'Восстановление жевательной группы' },
    ],
    reviews: [
      { author: 'Виктор Л.', rating: 5, text: 'Имплант прижился идеально, всё по плану.', date: 'июнь 2026' },
      { author: 'Наталья Р.', rating: 5, text: 'Очень опытный врач, доверяю полностью.', date: 'май 2026' },
    ],
  },
  o4: {
    id: 'o4', name: 'Сидорова Анна Викторовна', clinic: 'Частный кабинет',
    specialization: 'Терапевт-стоматолог', experienceYears: 6, proceduresCount: 900,
    responseTime: '~30 мин', verified: true, rating: 4.6, reviewsCount: 96,
    certificates: ['Диплом КГМУ, 2019', 'Курс по реставрации, 2022'],
    breakdown: { quality: 4.6, reviews: 4.5, experience: 4.2, procedures: 4.3, response: 4.3, satisfaction: 4.6 },
    cases: [{ title: 'Реставрация скола эмали', tag: 'Художественная реставрация' }],
    reviews: [
      { author: 'Дарья М.', rating: 5, text: 'Внимательная, честные цены. Рекомендую.', date: 'июнь 2026' },
    ],
  },
  o5: {
    id: 'o5', name: 'Егоров Павел Иванович', clinic: 'Клиника «Витастом»',
    specialization: 'Гигиенист / терапевт', experienceYears: 4, proceduresCount: 600,
    responseTime: '~40 мин', verified: false, rating: 4.5, reviewsCount: 64,
    certificates: ['Диплом КФУ, 2021'],
    breakdown: { quality: 4.5, reviews: 4.4, experience: 4.0, procedures: 4.0, response: 4.0, satisfaction: 4.5 },
    cases: [{ title: 'Профессиональная гигиена', tag: 'Ультразвук + Air Flow' }],
    reviews: [
      { author: 'Сергей В.', rating: 4, text: 'Хорошая чистка, всё аккуратно.', date: 'май 2026' },
    ],
  },
};

export function getDoctor(id?: string): DoctorProfile | undefined {
  return id ? DOCTORS[id] : undefined;
}
