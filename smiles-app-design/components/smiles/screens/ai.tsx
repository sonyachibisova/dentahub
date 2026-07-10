'use client'

import { useEffect, useState } from 'react'
import { Loader2, AlertTriangle, Sparkles } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, PillButton, SectionTitle } from '../ui'
import { ScrollArea } from '../phone'
import { AI_FINDINGS, PROBLEMS } from '@/lib/smiles/data'

const SEVERITY_TONE: Record<string, string> = {
  'лёгкая': 'bg-success-soft text-success',
  'средняя': 'bg-warning-soft text-warning',
  'серьёзная': 'bg-destructive/10 text-destructive',
}

export function AiScreen() {
  const { go, problemId } = useApp()
  const [loading, setLoading] = useState(true)
  const problem = PROBLEMS.find((p) => p.id === problemId)?.label ?? 'жалобу'

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="flex h-full flex-col bg-background">
        <StatusBar />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-info-soft text-primary">
            <Loader2 className="size-9 animate-spin" />
          </span>
          <h1 className="mt-6 text-xl font-extrabold">Анализируем снимки…</h1>
          <p className="mt-2 font-semibold text-muted-foreground">
            Нейросеть оценивает: {problem.toLowerCase()}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pt-1 pb-2">
        <BackButton onClick={() => go('step-description')} />
        <h1 className="flex-1 text-lg font-extrabold">Предварительная оценка</h1>
      </div>
      <ScrollArea>
        <div className="px-5 pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1.5 text-sm font-bold text-warning">
            <Sparkles className="size-4" />
            Сложность: средняя
          </span>

          <p className="mt-3 text-pretty leading-relaxed">
            На снимках видны локальные изменения эмали и мягких тканей в
            указанной зоне. Признаки умеренные, но требуют внимания стоматолога
            для точной оценки и выбора лечения.
          </p>

          <section className="mt-6">
            <SectionTitle>Вероятные находки</SectionTitle>
            <div className="mt-3 grid gap-3">
              {AI_FINDINGS.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex-1 font-bold leading-snug">{f.title}</p>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${SEVERITY_TONE[f.severity]}`}
                    >
                      {f.severity}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                      <span>уверенность</span>
                      <span>{f.confidence}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${f.confidence}%` }}
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {f.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Ориентировочный план</SectionTitle>
            <ul className="mt-3 grid gap-2">
              {[
                'Очный осмотр и уточняющая диагностика',
                'Профессиональная чистка проблемной зоны',
                'Восстановление тканей зуба (по решению врача)',
                'Контрольный визит и рекомендации по уходу',
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-2xl bg-card px-4 py-3 text-sm font-semibold"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-info-soft text-xs font-bold text-primary">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <SectionTitle>Рекомендация</SectionTitle>
            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              Рекомендуем записаться к стоматологу в ближайшие 3–5 дней. При
              усилении боли, отёке или повышении температуры — обратитесь
              срочно.
            </p>
          </section>

          <div className="mt-6 flex gap-3 rounded-2xl bg-warning-soft p-4">
            <AlertTriangle className="size-5 shrink-0 text-warning" />
            <p className="text-sm font-semibold leading-relaxed text-foreground">
              Это не диагноз, а информационная оценка для подбора вариантов
              лечения. Окончательный план лечения — после очного осмотра.
            </p>
          </div>
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton onClick={() => go('options')}>
          Подобрать варианты лечения
        </PillButton>
      </div>
    </div>
  )
}
