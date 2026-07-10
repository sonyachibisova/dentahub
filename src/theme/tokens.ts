/**
 * ЕДИНЫЙ ФАЙЛ ОФОРМЛЕНИЯ (дизайн-токены).
 *
 * Палитра синхронизирована с макетом из v0:
 *  • фон приложения — светло-голубой, карточки белые;
 *  • роли-акценты: пациент — мятный, врач — лаймовый, поставщик — лавандовый,
 *    информация/ссылки — синий;
 *  • пастельный soft → лёгкие подложки, deep → читаемый текст/ссылки.
 */

export const tokens = {
  color: {
    // ── Роли (из макета v0) ───────────────────────────────
    client: '#14B8A6', // мята — сценарий пациента
    clientSoft: '#D6F5EF',
    clientDeep: '#0F766E',

    dentist: '#65A30D', // лайм — сценарий врача/клиники
    dentistSoft: '#E6F6D4',
    dentistDeep: '#3F6212',

    supplier: '#7C6CF0', // лаванда — поставщики
    supplierSoft: '#E8E4FD',
    supplierDeep: '#5B4BD1',

    info: '#3B82F6', // синий — доп. акцент (карта, подсказки, ссылки)
    infoSoft: '#DBEAFE',
    infoDeep: '#1D4ED8',

    // ── Бренд (обратная совместимость → мята/клиент) ──────
    brand: '#14B8A6',
    brandDark: '#0F766E',
    brandLight: '#D6F5EF',

    // Тёмная «чернильная» заливка (тёмно-синий из макета)
    ink: '#17233B',

    // Дополнительный тёплый акцент (линия «сейчас» в расписании и т.п.)
    accent: '#FB7185',

    // Текст
    text: '#17233B',
    textMuted: '#64748B',
    textInverse: '#FFFFFF',

    // Поверхности
    background: '#FFFFFF',
    surface: '#F4F5F7',
    border: '#E2E8F0',

    // Статусы
    success: '#16A34A',
    successSoft: '#D6F2DF',
    warning: '#D97706',
    warningSoft: '#FDECCC',
    danger: '#EF4444',
    dangerSoft: '#FEE2E2',

    white: '#FFFFFF',
    black: '#000000',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Скругления — мягкие и крупные, как в макете
  radius: {
    sm: 14,
    md: 18,
    lg: 24,
    xl: 30,
    pill: 999,
  },

  // Мягкие тени карточек (тёмно-синий оттенок)
  shadow: {
    card: {
      shadowColor: '#17233B',
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 3,
    },
    float: {
      shadowColor: '#17233B',
      shadowOpacity: 0.16,
      shadowRadius: 24,
      shadowOffset: { width: 0, height: 12 },
      elevation: 8,
    },
  },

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
