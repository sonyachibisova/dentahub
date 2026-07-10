'use client'

import { useEffect, useState } from 'react'
import { Loader2, BadgeCheck, ChevronRight } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, Stars } from '../ui'
import { ScrollArea } from '../phone'
import { OFFERS } from '@/lib/smiles/data'

const fmt = (n: number) => n.toLocaleString('ru-RU')

export function OptionsScreen() {
  const { go, set } = useApp()
  const [visible, setVisible] = useState(1)
  const done = visible >= OFFERS.length

  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setVisible((v) => v + 1), 1100)
    return () => clearTimeout(t)
  }, [visible, done])

  const shown = OFFERS.slice(0, visible)
  const median = OFFERS[1].price

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pt-1 pb-2">
        <BackButton onClick={() => go('ai')} />
        <div className="flex-1">
          <h1 className="text-lg font-extrabold">Подбираем варианты лечения</h1>
        </div>
      </div>
      <ScrollArea>
        <div className="px-5 pb-6">
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Ваш обезличенный запрос отправлен врачам региона. Варианты лечения
            приходят в реальном времени.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-mint-soft p-4">
              <p className="text-2xl font-extrabold text-mint">{OFFERS.length}</p>
              <p className="text-sm font-bold text-muted-foreground">вариантов</p>
            </div>
            <div className="rounded-2xl bg-info-soft p-4">
              <p className="text-2xl font-extrabold text-primary">
                {fmt(median)} ₽
              </p>
              <p className="text-sm font-bold text-muted-foreground">
                медиана цены
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            {shown.map((o) => (
              <div
                key={o.id}
                className={`rounded-3xl border-2 bg-card p-4 ${
                  o.best ? 'border-mint' : 'border-border'
                }`}
              >
                {o.best && (
                  <span className="mb-2 inline-block rounded-full bg-mint px-3 py-1 text-xs font-extrabold text-mint-foreground">
                    Выгодный вариант
                  </span>
                )}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-1.5 font-extrabold">
                      {o.clinic}
                      {o.verified && (
                        <BadgeCheck className="size-4 text-primary" />
                      )}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-muted-foreground">
                      <Stars rating={o.rating} />{' '}
                      <span className="text-muted-foreground">
                        ({o.reviews})
                      </span>
                    </p>
                  </div>
                  <p className="text-xl font-extrabold">{fmt(o.price)} ₽</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-muted-foreground">
                  <span className="rounded-full bg-muted px-2.5 py-1">
                    {o.visits} визита · {o.days} дн.
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-1">
                    Гарантия {o.warranty} мес.
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-1">
                    {o.materials}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      set({ selectedOfferId: o.id })
                      go('doctor')
                    }}
                    className="flex items-center gap-0.5 text-sm font-extrabold text-primary"
                  >
                    Профиль и отзывы врача
                    <ChevronRight className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      set({ selectedOfferId: o.id })
                      go('booking')
                    }}
                    className="ml-auto rounded-full bg-primary px-6 py-2.5 text-sm font-extrabold text-primary-foreground transition active:scale-95"
                  >
                    Выбрать
                  </button>
                </div>
              </div>
            ))}

            {!done && (
              <div className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/60 py-4 text-sm font-bold text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Ждём ещё варианты…
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
