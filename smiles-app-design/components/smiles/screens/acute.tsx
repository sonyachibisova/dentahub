'use client'

import { useState } from 'react'
import { Check, MapPin } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, PillButton, Stars } from '../ui'
import { ScrollArea } from '../phone'
import { ACUTE_PROBLEMS, ACUTE_DOCTORS, type AcuteDoctor } from '@/lib/smiles/data'

type Stage = 'form' | 'doctors' | 'done'

export function AcuteScreen() {
  const { go } = useApp()
  const [stage, setStage] = useState<Stage>('form')
  const [problem, setProblem] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [doctor, setDoctor] = useState<AcuteDoctor | null>(null)

  if (stage === 'done') {
    return (
      <div className="flex h-full flex-col bg-background">
        <StatusBar />
        <ScrollArea>
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-success text-white shadow-lg shadow-success/30">
              <Check className="size-10" strokeWidth={3} />
            </span>
            <h1 className="mt-6 text-2xl font-extrabold">
              Вы записаны на срочный приём
            </h1>
            <p className="mt-3 text-xl font-extrabold text-mint">
              {doctor?.name}
            </p>
            <p className="mt-1 font-semibold text-muted-foreground">
              {doctor?.slot} · {doctor?.clinic}
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Клиника предупреждена, что случай срочный. Вам придёт напоминание и
              маршрут.
            </p>
          </div>
        </ScrollArea>
        <div className="border-t border-border/60 bg-card px-5 py-4">
          <PillButton variant="success" onClick={() => go('onboarding')}>
            На главную
          </PillButton>
        </div>
      </div>
    )
  }

  if (stage === 'doctors') {
    return (
      <div className="flex h-full flex-col bg-background">
        <div className="bg-destructive pb-4">
          <StatusBar tone="light" />
          <div className="flex items-center gap-3 px-5 pt-1">
            <BackButton tone="light" onClick={() => setStage('form')} />
            <div>
              <h1 className="text-lg font-extrabold text-white">
                Ближайшие врачи сейчас
              </h1>
              <p className="text-sm font-semibold text-white/90">
                Принимают сегодня · приоритетная обработка
              </p>
            </div>
          </div>
        </div>
        <ScrollArea>
          <div className="grid gap-3 px-5 py-4">
            {ACUTE_DOCTORS.map((d) => (
              <div
                key={d.id}
                className="rounded-3xl border border-border bg-card p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-mint-soft text-lg font-extrabold text-mint">
                    {d.name.charAt(0)}
                  </span>
                  <div className="flex-1">
                    <p className="font-extrabold">{d.name}</p>
                    <p className="text-sm font-semibold text-muted-foreground">
                      {d.clinic}
                    </p>
                  </div>
                  <Stars rating={d.rating} />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-sm font-semibold text-muted-foreground">
                    <MapPin className="size-4" />
                    {d.km} км · {d.min} мин
                  </span>
                  <span className="rounded-full bg-destructive/10 px-3 py-1 text-sm font-bold text-destructive">
                    {d.slot}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDoctor(d)
                    setStage('done')
                  }}
                  className="mt-3 w-full rounded-full bg-destructive py-3 font-extrabold text-destructive-foreground transition active:scale-[0.98]"
                >
                  Записаться срочно
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    )
  }

  // stage form
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="bg-destructive pb-5">
        <StatusBar tone="light" />
        <div className="flex items-center gap-3 px-5 pt-1">
          <BackButton tone="light" onClick={() => go('onboarding')} />
          <div>
            <h1 className="text-lg font-extrabold text-white">🚨 Острая боль</h1>
            <p className="text-sm font-semibold text-white/90">
              Быстро подберём врача, который примет вас сегодня.
            </p>
          </div>
        </div>
      </div>
      <ScrollArea>
        <div className="px-5 py-5">
          <h2 className="text-lg font-extrabold">Что случилось?</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {ACUTE_PROBLEMS.map((p) => {
              const active = problem === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProblem(p.id)}
                  className={`flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition active:scale-[0.98] ${
                    active
                      ? 'border-destructive bg-destructive/5'
                      : 'border-border bg-card'
                  }`}
                >
                  <span className="text-2xl">{p.emoji}</span>
                  <span className="text-sm font-bold leading-snug">
                    {p.label}
                  </span>
                </button>
              )
            })}
          </div>

          <h2 className="mt-5 text-lg font-extrabold">
            Коротко опишите{' '}
            <span className="text-sm font-semibold text-muted-foreground">
              (необязательно)
            </span>
          </h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Например: резкая боль справа снизу, отдаёт в ухо…"
            className="mt-3 w-full resize-none rounded-2xl border border-border bg-card p-4 text-sm outline-none focus:border-destructive"
          />
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton
          variant="danger"
          disabled={!problem}
          onClick={() => setStage('doctors')}
        >
          Найти врача сейчас
        </PillButton>
      </div>
    </div>
  )
}
