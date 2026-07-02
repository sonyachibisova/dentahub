/**
 * ЕДИНЫЙ ФАЙЛ ОФОРМЛЕНИЯ (дизайн-токены).
 *
 * Палитра построена на четырёх акцентных цветах по сценариям:
 *  • клиент (пациент)      — мятный
 *  • стоматологи           — лаймовый
 *  • поставщики / тендеры  — лавандовый
 *  • дополнительный        — голубой (информация, карта, ссылки)
 *
 * Пастельный акцент → заливки карточек и кнопок (текст тёмный),
 * deep-вариант → читаемый текст/ссылки, soft-вариант → лёгкие подложки.
 */

export const tokens = {
  color: {
    // ── Роли ──────────────────────────────────────────────
    client: '#8FF0DB', // мятный — сценарий пациента
    clientSoft: '#E3FBF5',
    clientDeep: '#0B7B6A',

    dentist: '#D9F669', // лаймовый — сценарий врача/клиники
    dentistSoft: '#F3FBD4',
    dentistDeep: '#55700A',

    supplier: '#F0CBF6', // лавандовый — поставщики / тендеры
    supplierSoft: '#FAEBFC',
    supplierDeep: '#8A3AA4',

    info: '#A3D5FE', // голубой — доп. акцент (карта, подсказки, ссылки)
    infoSoft: '#EAF4FF',
    infoDeep: '#1667C0',

    // ── Бренд (обратная совместимость → мятный/клиент) ────
    brand: '#0B7B6A',
    brandDark: '#085F52',
    brandLight: '#E3FBF5',

    // Тёмная «чернильная» заливка для контрастных кнопок и чипов
    ink: '#131F1C',

    // Дополнительный акцент (линия «сейчас» в расписании и т.п.)
    accent: '#FF7A6B',

    // Текст
    text: '#131F1C',
    textMuted: '#5E6B67',
    textInverse: '#FFFFFF',

    // Поверхности
    background: '#FCFDFC',
    surface: '#F2F6F4',
    border: '#E4EAE7',

    // Статусы
    success: '#16A34A',
    warning: '#F59E0B',
    danger: '#E5484D',
    dangerSoft: '#FFECEB',

    white: '#FFFFFF',
    black: '#000000',
  },

  // Отступы (используем кратные значения)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Скругление углов — мягкое, как в референсах
  radius: {
    sm: 12,
    md: 18,
    lg: 26,
    xl: 32,
    pill: 999,
  },

  // Мягкие тени карточек
  shadow: {
    card: {
      shadowColor: '#12332C',
      shadowOpacity: 0.07,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
      elevation: 3,
    },
    float: {
      shadowColor: '#12332C',
      shadowOpacity: 0.14,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 10 },
      elevation: 8,
    },
  },

  // Типографика
  font: {
    sizeXs: 13,
    sizeSm: 15,
    sizeMd: 17,
    sizeLg: 22,
    sizeXl: 30,
    sizeXxl: 40,
    weightRegular: '400',
    weightMedium: '600',
    weightBold: '700',
  },
} as const;

export type Tokens = typeof tokens;

/** Роли-сценарии и их акцентные наборы. */
export type Role = 'client' | 'dentist' | 'supplier' | 'info';

export const roleColors: Record<
  Role,
  { accent: string; soft: string; deep: string }
> = {
  client: {
    accent: tokens.color.client,
    soft: tokens.color.clientSoft,
    deep: tokens.color.clientDeep,
  },
  dentist: {
    accent: tokens.color.dentist,
    soft: tokens.color.dentistSoft,
    deep: tokens.color.dentistDeep,
  },
  supplier: {
    accent: tokens.color.supplier,
    soft: tokens.color.supplierSoft,
    deep: tokens.color.supplierDeep,
  },
  info: {
    accent: tokens.color.info,
    soft: tokens.color.infoSoft,
    deep: tokens.color.infoDeep,
  },
};
