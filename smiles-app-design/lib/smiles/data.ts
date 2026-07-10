export type Screen =
  | 'onboarding'
  | 'home'
  | 'acute'
  | 'step-problem'
  | 'step-photo'
  | 'step-description'
  | 'ai'
  | 'options'
  | 'doctor'
  | 'booking'
  | 'health'
  | 'clinics'

export type ProblemOption = {
  id: string
  label: string
  emoji: string
}

export const PROBLEMS: ProblemOption[] = [
  { id: 'ache', label: 'Болит зуб', emoji: '😣' },
  { id: 'chip', label: 'Скол эмали', emoji: '🦷' },
  { id: 'missing', label: 'Отсутствует зуб', emoji: '😬' },
  { id: 'smile', label: 'Хочу исправить улыбку', emoji: '✨' },
  { id: 'gums', label: 'Кровоточат дёсны', emoji: '🩸' },
  { id: 'dark', label: 'Потемнел зуб', emoji: '🌑' },
  { id: 'hygiene', label: 'Гигиена и чистка', emoji: '🪥' },
  { id: 'other', label: 'Другое', emoji: '❓' },
]

export const ACUTE_PROBLEMS: ProblemOption[] = [
  { id: 'sharp', label: 'Сильная острая боль', emoji: '⚡' },
  { id: 'flux', label: 'Флюс / отёк', emoji: '🤕' },
  { id: 'trauma', label: 'Травма зуба', emoji: '🦷' },
  { id: 'filling', label: 'Выпала пломба / коронка', emoji: '🕳️' },
  { id: 'bleeding', label: 'Кровотечение', emoji: '🩸' },
  { id: 'other', label: 'Другое', emoji: '❓' },
]

export type Offer = {
  id: string
  clinic: string
  verified: boolean
  price: number
  rating: number
  reviews: number
  visits: number
  days: number
  warranty: number
  materials: string
  best?: boolean
  doctorName: string
  specialty: string
}

export const OFFERS: Offer[] = [
  {
    id: 'o1',
    clinic: 'Клиника «Денталь»',
    verified: true,
    price: 18900,
    rating: 4.9,
    reviews: 214,
    visits: 2,
    days: 5,
    warranty: 24,
    materials: 'Материал: композит премиум',
    best: true,
    doctorName: 'Игорь Соколов',
    specialty: 'Терапевт-стоматолог',
  },
  {
    id: 'o2',
    clinic: 'Центр «Белый Кит»',
    verified: true,
    price: 21500,
    rating: 4.8,
    reviews: 176,
    visits: 2,
    days: 7,
    warranty: 18,
    materials: 'Материал: керамическая вкладка',
    doctorName: 'Анна Ковалёва',
    specialty: 'Стоматолог-ортопед',
  },
  {
    id: 'o3',
    clinic: 'Стоматология «Улыбка+»',
    verified: true,
    price: 24800,
    rating: 5.0,
    reviews: 98,
    visits: 3,
    days: 9,
    warranty: 36,
    materials: 'Материал: цельнокерамика E.max',
    doctorName: 'Дмитрий Орлов',
    specialty: 'Стоматолог-хирург',
  },
]

export type AcuteDoctor = {
  id: string
  name: string
  rating: number
  clinic: string
  km: number
  min: number
  slot: string
}

export const ACUTE_DOCTORS: AcuteDoctor[] = [
  {
    id: 'a1',
    name: 'Мария Волкова',
    rating: 4.9,
    clinic: 'Клиника «Денталь»',
    km: 1.2,
    min: 8,
    slot: 'сегодня 15:30',
  },
  {
    id: 'a2',
    name: 'Сергей Наумов',
    rating: 4.7,
    clinic: 'Центр «Белый Кит»',
    km: 2.4,
    min: 14,
    slot: 'сегодня 16:15',
  },
  {
    id: 'a3',
    name: 'Ольга Титова',
    rating: 4.8,
    clinic: 'Стоматология «Улыбка+»',
    km: 3.1,
    min: 19,
    slot: 'сегодня 17:00',
  },
]

export type Finding = {
  title: string
  severity: 'лёгкая' | 'средняя' | 'серьёзная'
  confidence: number
  note: string
}

export const AI_FINDINGS: Finding[] = [
  {
    title: 'Видимое потемнение в области жевательной поверхности',
    severity: 'средняя',
    confidence: 82,
    note: 'На снимке заметно затемнение эмали — возможный признак разрушения тканей.',
  },
  {
    title: 'Признаки воспаления десны рядом с проблемной зоной',
    severity: 'лёгкая',
    confidence: 64,
    note: 'Краевая десна выглядит покрасневшей и слегка отёчной.',
  },
]

export type ClinicMarker = {
  id: string
  name: string
  district: string
  address: string
  rating: number
  km: number
  min: number
  parking: boolean
  load: 'low' | 'mid' | 'high'
  favorite: boolean
  x: number
  y: number
}

export const CLINICS: ClinicMarker[] = [
  {
    id: 'c1',
    name: 'Клиника «Денталь»',
    district: 'Центральный район',
    address: 'ул. Пушкина, 24',
    rating: 4.9,
    km: 1.2,
    min: 8,
    parking: true,
    load: 'low',
    favorite: true,
    x: 32,
    y: 38,
  },
  {
    id: 'c2',
    name: 'Центр «Белый Кит»',
    district: 'Советский район',
    address: 'пр. Мира, 108',
    rating: 4.8,
    km: 2.4,
    min: 14,
    parking: true,
    load: 'mid',
    favorite: false,
    x: 64,
    y: 30,
  },
  {
    id: 'c3',
    name: 'Стоматология «Улыбка+»',
    district: 'Ленинский район',
    address: 'ул. Садовая, 5',
    rating: 5.0,
    km: 3.1,
    min: 19,
    parking: false,
    load: 'high',
    favorite: false,
    x: 50,
    y: 66,
  },
]

export const LOAD_LABEL: Record<ClinicMarker['load'], string> = {
  low: 'свободно',
  mid: 'умеренно',
  high: 'загружено',
}
