import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { Lot } from '@/features/tender/lots';

export type Appointment = {
  id: string;
  title: string; // процедура
  patient: string; // имя пациента (в демо — условное)
  date: string; // 'YYYY-MM-DD'
  time: string; // 'HH:MM'
  durationMin: number;
  source: 'tender' | 'manual';
  price?: number;
};

function isoDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

let counter = 100;
function nextId() {
  counter += 1;
  return `a${counter}`;
}

const SEED: Appointment[] = [
  { id: 'a1', title: 'Лечение кариеса', patient: 'Пациент №1842', date: isoDate(0), time: '14:30', durationMin: 60, source: 'tender', price: 6500 },
  { id: 'a2', title: 'Профессиональная гигиена', patient: 'Пациент №1903', date: isoDate(0), time: '16:00', durationMin: 45, source: 'manual' },
  { id: 'a3', title: 'Консультация по имплантации', patient: 'Пациент №1955', date: isoDate(1), time: '10:00', durationMin: 30, source: 'tender', price: 42000 },
];

type ScheduleContextValue = {
  appointments: Appointment[];
  addManual: (input: Omit<Appointment, 'id' | 'source'>) => void;
  addFromLot: (lot: Lot, price: number) => void;
  move: (id: string, date: string, time: string) => void;
  remove: (id: string) => void;
};

const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(SEED);

  const addManual = useCallback((input: Omit<Appointment, 'id' | 'source'>) => {
    setAppointments((prev) => [...prev, { ...input, id: nextId(), source: 'manual' }]);
  }, []);

  const addFromLot = useCallback((lot: Lot, price: number) => {
    setAppointments((prev) => [
      ...prev,
      {
        id: nextId(),
        title: lot.title,
        patient: `Пациент · ${lot.city}`,
        date: isoDate(1),
        time: '11:00',
        durationMin: 60,
        source: 'tender',
        price,
      },
    ]);
  }, []);

  const move = useCallback((id: string, date: string, time: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, date, time } : a))
    );
  }, []);

  const remove = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = useMemo(
    () => ({ appointments, addManual, addFromLot, move, remove }),
    [appointments, addManual, addFromLot, move, remove]
  );

  return <ScheduleContext.Provider value={value}>{children}</ScheduleContext.Provider>;
}

export function useSchedule() {
  const ctx = useContext(ScheduleContext);
  if (!ctx) throw new Error('useSchedule должен использоваться внутри ScheduleProvider');
  return ctx;
}

/** Утилита: человекочитаемая дата для заголовка дня. */
export function formatDayLabel(date: string): string {
  const today = isoDate(0);
  const tomorrow = isoDate(1);
  if (date === today) return 'Сегодня';
  if (date === tomorrow) return 'Завтра';
  const d = new Date(date + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
}
