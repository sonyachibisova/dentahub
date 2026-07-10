'use client'

import { Check, Lock } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, PillButton } from '../ui'
import { ScrollArea } from '../phone'
import { OFFERS } from '@/lib/smiles/data'

const fmt = (n: number) => n.toLocaleString('ru-RU')

export function BookingScreen() {
  const { go, selectedOfferId, reset } = useApp()
  const offer = OFFERS.find((o) => o.id === selectedOfferId) ?? OFFERS[0]
  const prepay = Math.round(offer.price * 0.2)

  const finish = () => {
    reset()
    go('home')
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <ScrollArea>
        <div className="flex flex-col items-center px-5 pb-6 pt-6 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-success text-white shadow-lg shadow-success/30">
            <Check className="size-8" strokeWidth={3} />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold">Врач выбран!</h1>
          <p className="mt-1 font-semibold text-muted-foreground">
            {offer.clinic}
          </p>
        </div>

        <div className="px-5">
          <div className="rounded-3xl border border-border bg-card p-5">
            <Row label="Стоимость лечения" value={`${fmt(offer.price)} ₽`} />
            <div className="my-3 h-px bg-border" />
            <div className="flex items-center justify-between rounded-2xl bg-mint-soft px-4 py-3">
              <span className="font-extrabold text-foreground">
                Предоплата (20%)
              </span>
              <span className="text-lg font-extrabold text-mint">
                {fmt(prepay)} ₽
              </span>
            </div>
            <div className="my-3 h-px bg-border" />
            <Row label="Визитов" value={`${offer.visits}`} />
            <Row label="Гарантия" value={`${offer.warranty} мес.`} />
          </div>

          <div className="mt-4 flex gap-3 rounded-2xl bg-info-soft p-4">
            <Lock className="size-5 shrink-0 text-primary" />
            <p className="text-sm font-semibold leading-relaxed text-foreground">
              Предоплата замораживается в безопасной сделке и перечисляется
              клинике только после первого приёма.
            </p>
          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Оплата и бронирование имитированы для демонстрации сценария.
          </p>
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton variant="mint" onClick={finish}>
          Внести предоплату {fmt(prepay)} ₽
        </PillButton>
        <button
          type="button"
          onClick={finish}
          className="mt-3 w-full rounded-full bg-muted py-3.5 font-extrabold text-foreground transition active:scale-[0.98]"
        >
          На главную
        </button>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="font-semibold text-muted-foreground">{label}</span>
      <span className="font-extrabold">{value}</span>
    </div>
  )
}
