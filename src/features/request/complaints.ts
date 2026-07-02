/** Каталог жалоб пациента (Шаг 2 из брифа). */

export type Complaint = {
  id: string;
  label: string;
  emoji: string;
};

export const COMPLAINTS: Complaint[] = [
  { id: 'toothache', label: 'Болит зуб', emoji: '😣' },
  { id: 'chip', label: 'Скол эмали', emoji: '🦷' },
  { id: 'missing', label: 'Отсутствует зуб', emoji: '😬' },
  { id: 'smile', label: 'Хочу исправить улыбку', emoji: '✨' },
  { id: 'gums', label: 'Кровоточат дёсны', emoji: '🩸' },
  { id: 'color', label: 'Потемнел зуб', emoji: '🌑' },
  { id: 'cleaning', label: 'Гигиена и чистка', emoji: '🪥' },
  { id: 'other', label: 'Другое', emoji: '❓' },
];

export function getComplaint(id?: string): Complaint | undefined {
  return COMPLAINTS.find((c) => c.id === id);
}
