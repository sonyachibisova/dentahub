/** Параметры сетки расписания и помощники для работы со временем. */

export const GRID_START_HOUR = 8;
export const GRID_END_HOUR = 21; // последняя строка — 20:30
export const SLOT_MIN = 30;
export const TOTAL_SLOTS = ((GRID_END_HOUR - GRID_START_HOUR) * 60) / SLOT_MIN;

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(min: number): string {
  const clamped = Math.max(0, Math.min(24 * 60 - SLOT_MIN, min));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** Номер слота от начала сетки (0 = GRID_START_HOUR:00). */
export function slotFromTime(time: string): number {
  return (timeToMinutes(time) - GRID_START_HOUR * 60) / SLOT_MIN;
}

export function timeFromSlot(slot: number): string {
  return minutesToTime(GRID_START_HOUR * 60 + slot * SLOT_MIN);
}

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export type DayMeta = {
  date: string;
  weekdayShort: string;
  dayNum: number;
  isToday: boolean;
};

/** 7 дней начиная с сегодня. */
export function weekDates(): DayMeta[] {
  const today = isoDate(new Date());
  const result: DayMeta[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const date = isoDate(d);
    result.push({
      date,
      weekdayShort: d.toLocaleDateString('ru-RU', { weekday: 'short' }),
      dayNum: d.getDate(),
      isToday: date === today,
    });
  }
  return result;
}

/** Текущее время как доля высоты сетки (0..1), либо null если вне диапазона. */
export function nowFraction(): number | null {
  const now = new Date();
  const min = now.getHours() * 60 + now.getMinutes();
  const start = GRID_START_HOUR * 60;
  const end = GRID_END_HOUR * 60;
  if (min < start || min > end) return null;
  return (min - start) / (end - start);
}
