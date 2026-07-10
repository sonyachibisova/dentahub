'use client'

import { Bell, Check, Sparkle, Clock3 } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, PillButton, SectionTitle } from '../ui'
import { ScrollArea, BottomNav } from '../phone'

const REMINDERS = [
  {
    icon: '🪥',
    title: 'Пора на профессиональную гигиену',
    sub: 'последняя была 4 мес назад',
  },
  {
    icon: '🩺',
    title: 'Плановый осмотр',
    sub: 'рекомендуется раз в полгода',
  },
]

const STAGES = [
  { title: 'Консультация и снимок', done: true, date: '2 апр' },
  { title: 'Установка импланта', done: true, date: '18 апр' },
  { title: 'Приживление и контроль', done: false, date: '20 июн' },
  { title: 'Установка коронки', done: false, date: '5 авг' },
]

const HISTORY = [
  { name: 'Лечение кариеса 3.6', clinic: 'Клиника «Денталь»', date: '12 фев 2025' },
  { name: 'Профессиональная гигиена', clinic: 'Центр «Белый Кит»', date: '4 ноя 2024' },
  { name: 'Удаление зуба 4.8', clinic: 'Стоматология «Улыбка+»', date: '20 авг 2024' },
]

export function HealthScreen() {
  const { go } = useApp()
  const doneCount = STAGES.filter((s) => s.done).length

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pt-1 pb-2">
        <BackButton onClick={() => go('home')} />
        <h1 className="flex-1 text-lg font-extrabold">Моё здоровье</h1>
      </div>
      <ScrollArea>
        <div className="px-5 pb-28">
          {/* loyalty */}
          <div className="rounded-[28px] bg-mint p-5 text-mint-foreground shadow-xl shadow-mint/25">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-sm font-extrabold">
                <Sparkle className="size-4" /> Серебро
              </span>
              <span className="text-2xl font-extrabold">350 баллов</span>
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-[70%] rounded-full bg-white" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mint-foreground/90">
              До уровня «Золото» — 150 баллов. Баллы начисляются за лечение и
              отзывы, ими можно оплатить до 20% визита.
            </p>
          </div>

          {/* reminders */}
          <section className="mt-6">
            <SectionTitle>Напоминания</SectionTitle>
            <div className="mt-3 grid gap-3">
              {REMINDERS.map((r) => (
                <div
                  key={r.title}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-warning-soft text-xl">
                    {r.icon}
                  </span>
                  <div className="flex-1">
                    <p className="font-bold leading-snug">{r.title}</p>
                    <p className="text-sm font-semibold text-muted-foreground">
                      {r.sub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => go('clinics')}
                    className="text-sm font-extrabold text-primary"
                  >
                    Записаться
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* current treatment */}
          <section className="mt-6">
            <SectionTitle>Текущее лечение</SectionTitle>
            <div className="mt-3 rounded-3xl border border-border bg-card p-5">
              <p className="text-lg font-extrabold">Имплантация 2.1</p>
              <p className="text-sm font-semibold text-muted-foreground">
                Клиника «Денталь»
              </p>
              <div className="mt-3 flex items-center justify-between text-sm font-bold">
                <span className="text-muted-foreground">
                  Этап {doneCount} из {STAGES.length}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-mint"
                  style={{ width: `${(doneCount / STAGES.length) * 100}%` }}
                />
              </div>
              <ul className="mt-4 grid gap-3">
                {STAGES.map((s) => (
                  <li key={s.title} className="flex items-center gap-3">
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                        s.done
                          ? 'bg-success text-white'
                          : 'border-2 border-border bg-card'
                      }`}
                    >
                      {s.done ? (
                        <Check className="size-3.5" strokeWidth={3} />
                      ) : (
                        <Clock3 className="size-3 text-muted-foreground" />
                      )}
                    </span>
                    <span
                      className={`flex-1 text-sm font-bold ${
                        s.done ? '' : 'text-muted-foreground'
                      }`}
                    >
                      {s.title}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {s.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* history */}
          <section className="mt-6">
            <SectionTitle>История лечения</SectionTitle>
            <div className="mt-3 grid gap-2">
              {HISTORY.map((h) => (
                <div
                  key={h.name}
                  className="flex items-center justify-between rounded-2xl bg-card px-4 py-3"
                >
                  <div>
                    <p className="font-bold">{h.name}</p>
                    <p className="text-sm font-semibold text-muted-foreground">
                      {h.clinic}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {h.date}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-6">
            <PillButton variant="ghost">
              <Bell className="size-5" />
              Настроить уведомления
            </PillButton>
          </div>
        </div>
      </ScrollArea>
      <BottomNav current="health" />
    </div>
  )
}
