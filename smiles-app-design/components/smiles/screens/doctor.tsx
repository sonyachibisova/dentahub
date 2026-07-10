'use client'

import { BadgeCheck, ArrowRight, ScrollText } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, PillButton, SectionTitle, Stars } from '../ui'
import { ScrollArea } from '../phone'
import { OFFERS } from '@/lib/smiles/data'

const CRITERIA = [
  { label: 'Качество услуг', value: 4.9 },
  { label: 'Удовлетворённость результатом', value: 4.8 },
  { label: 'Отзывы пациентов', value: 4.9 },
  { label: 'Опыт работы', value: 4.7 },
  { label: 'Количество процедур', value: 5.0 },
  { label: 'Скорость ответа', value: 4.6 },
]

const CERTS = [
  'Диплом СтГМУ, специальность «Стоматология»',
  'Сертификат по эстетической реставрации',
  'Курс имплантологии, Straumann Academy',
]

const REVIEWS = [
  {
    author: 'Екатерина М.',
    stars: 5,
    text: 'Всё объяснил спокойно и подробно, лечение прошло без боли. Результатом очень довольна.',
    date: '12 мая',
  },
  {
    author: 'Андрей П.',
    stars: 5,
    text: 'Быстро ответил на заявку, цена совпала с предложением. Рекомендую!',
    date: '3 мая',
  },
]

const BEFORE_AFTER = ['bg-warning-soft', 'bg-mint-soft']

export function DoctorScreen() {
  const { go, selectedOfferId } = useApp()
  const offer = OFFERS.find((o) => o.id === selectedOfferId) ?? OFFERS[0]

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pt-1 pb-2">
        <BackButton onClick={() => go('options')} />
        <h1 className="flex-1 text-lg font-extrabold">Профиль врача</h1>
      </div>
      <ScrollArea>
        <div className="px-5 pb-6">
          <div className="flex items-center gap-4">
            <span className="flex size-20 items-center justify-center rounded-3xl bg-mint-soft text-2xl font-extrabold text-mint">
              {offer.doctorName.charAt(0)}
            </span>
            <div>
              <p className="text-xl font-extrabold">{offer.doctorName}</p>
              <p className="text-sm font-semibold text-muted-foreground">
                {offer.specialty}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                <Stars rating={offer.rating} /> · {offer.reviews} отзывов ·{' '}
                <span className="inline-flex items-center gap-0.5 text-primary">
                  <BadgeCheck className="size-4" />
                  проверен
                </span>
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { v: '12', l: 'стаж (лет)' },
              { v: '1500+', l: 'процедур' },
              { v: '~15 мин', l: 'скорость ответа' },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl bg-card p-3 text-center"
              >
                <p className="text-lg font-extrabold">{s.v}</p>
                <p className="text-xs font-semibold leading-tight text-muted-foreground">
                  {s.l}
                </p>
              </div>
            ))}
          </div>

          <section className="mt-6">
            <SectionTitle>Рейтинг по критериям</SectionTitle>
            <div className="mt-3 grid gap-3">
              {CRITERIA.map((c) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className="text-muted-foreground">{c.label}</span>
                    <span>{c.value.toFixed(1)}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-mint"
                      style={{ width: `${(c.value / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Квалификация и сертификаты</SectionTitle>
            <ul className="mt-3 grid gap-2">
              {CERTS.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-2xl bg-card px-4 py-3 text-sm font-semibold"
                >
                  <ScrollText className="mt-0.5 size-4 shrink-0 text-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <SectionTitle>Портфолио · до / после</SectionTitle>
            <div className="mt-3 grid gap-3">
              {['Реставрация переднего зуба', 'Профессиональное отбеливание'].map(
                (title) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-border bg-card p-4"
                  >
                    <p className="font-bold">{title}</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      Результат лечения
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      {BEFORE_AFTER.map((tone, i) => (
                        <div key={i} className="flex-1">
                          <div
                            className={`flex aspect-video items-center justify-center rounded-xl ${tone} text-2xl`}
                          >
                            🦷
                          </div>
                          <p className="mt-1 text-center text-xs font-bold text-muted-foreground">
                            {i === 0 ? 'до' : 'после'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ),
              )}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle>Отзывы пациентов</SectionTitle>
            <div className="mt-3 grid gap-3">
              {REVIEWS.map((r) => (
                <div
                  key={r.author}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-extrabold">{r.author}</p>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {r.date}
                    </span>
                  </div>
                  <p className="text-sm text-amber-400">
                    {'★'.repeat(r.stars)}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton onClick={() => go('booking')}>
          Выбрать этого врача
          <ArrowRight className="size-5" />
        </PillButton>
      </div>
    </div>
  )
}
