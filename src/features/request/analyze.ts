import { analyzeWithAI } from '@/lib/ai';
import type { AiResult } from './RequestContext';

/**
 * Резервные (mock) результаты на случай, если AI недоступен —
 * чтобы демо никогда не падало.
 */

const MOCK_BY_COMPLAINT: Record<string, AiResult> = {
  toothache: {
    findings: [
      { title: 'Кариес дентина (зуб 4.6)', detail: 'Глубокое поражение, вероятно затронут дентин.', confidence: 0.82 },
      { title: 'Гиперчувствительность', detail: 'Реакция на холодное/горячее.', confidence: 0.6 },
    ],
    manipulations: ['Лечение кариеса', 'Постановка пломбы', 'Рентген-снимок'],
    complexity: 'medium',
  },
  chip: {
    findings: [
      { title: 'Скол эмали (фронтальная группа)', detail: 'Краевой дефект без вовлечения пульпы.', confidence: 0.78 },
    ],
    manipulations: ['Художественная реставрация', 'Полировка'],
    complexity: 'low',
  },
  missing: {
    findings: [
      { title: 'Адентия в области 2.1', detail: 'Отсутствует зуб, возможна имплантация.', confidence: 0.85 },
    ],
    manipulations: ['Консультация хирурга', 'Имплантация', 'Коронка'],
    complexity: 'high',
  },
  smile: {
    findings: [
      { title: 'Эстетический запрос', detail: 'Неровный зубной ряд, возможна ортодонтия или виниры.', confidence: 0.7 },
    ],
    manipulations: ['Консультация ортодонта', 'Виниры / элайнеры'],
    complexity: 'medium',
  },
  gums: {
    findings: [
      { title: 'Гингивит / пародонтит лёгкой степени', detail: 'Воспаление дёсен, кровоточивость.', confidence: 0.74 },
    ],
    manipulations: ['Профессиональная гигиена', 'Кюретаж', 'Контроль'],
    complexity: 'medium',
  },
  color: {
    findings: [
      { title: 'Изменение цвета зуба', detail: 'Возможна депульпация в анамнезе или налёт.', confidence: 0.66 },
    ],
    manipulations: ['Диагностика', 'Отбеливание / реставрация'],
    complexity: 'low',
  },
  cleaning: {
    findings: [
      { title: 'Зубной налёт и камень', detail: 'Показана профессиональная гигиена.', confidence: 0.8 },
    ],
    manipulations: ['Ультразвуковая чистка', 'Air Flow', 'Полировка'],
    complexity: 'low',
  },
};

const DEFAULT_RESULT: AiResult = {
  findings: [
    { title: 'Требуется уточнение', detail: 'Рекомендован осмотр для постановки диагноза.', confidence: 0.5 },
  ],
  manipulations: ['Консультация стоматолога'],
  complexity: 'low',
};

export async function analyzePhotos(input: {
  complaintId?: string;
  photos: string[];
  description: string;
}): Promise<AiResult> {
  try {
    // Реальный анализ нейросетью через серверную функцию
    return await analyzeWithAI({
      complaintId: input.complaintId,
      description: input.description,
      images: input.photos,
    });
  } catch (e) {
    // Если AI недоступен — мягкий откат на заглушку, демо не падает
    console.warn('AI недоступен, показываю резервный результат:', e);
    await new Promise((resolve) => setTimeout(resolve, 800));
    return (input.complaintId && MOCK_BY_COMPLAINT[input.complaintId]) || DEFAULT_RESULT;
  }
}
