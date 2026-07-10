'use client'

import Image from 'next/image'
import { ChevronRight, Stethoscope, User } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar } from '../ui'
import { ScrollArea } from '../phone'

export function OnboardingScreen() {
  const { go } = useApp()
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-info-soft to-card">
      <StatusBar />
      <ScrollArea>
        <div className="flex flex-1 flex-col px-6 pb-8 pt-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
              <ToothMark />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              SMILES
            </span>
          </div>

          <div className="relative mx-auto mt-6 mb-2 aspect-square w-56 overflow-hidden rounded-[36px] bg-info-soft">
            <Image
              src="/smiles-tooth.png"
              alt="Иллюстрация здорового зуба"
              fill
              className="object-cover"
              priority
            />
          </div>

          <h1 className="text-balance text-3xl font-extrabold leading-tight">
            Уверенная улыбка — умная забота
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Загрузите фото — врачи предложат варианты лечения, план и стоимость.
          </p>

          <button
            type="button"
            onClick={() => go('acute')}
            className="mt-6 flex items-center gap-3 rounded-3xl bg-destructive px-5 py-4 text-left text-destructive-foreground shadow-lg shadow-destructive/25 transition active:scale-[0.98]"
          >
            <span className="text-2xl">🚨</span>
            <span className="flex-1">
              <span className="block text-base font-extrabold">Острая боль</span>
              <span className="block text-sm font-semibold opacity-90">
                Срочная помощь — врач примет сегодня
              </span>
            </span>
            <ChevronRight className="size-5 shrink-0" />
          </button>

          <div className="mt-4 grid gap-3">
            <RoleCard
              tone="mint"
              icon={<User className="size-6" />}
              title="Я пациент"
              onClick={() => go('home')}
            />
            <RoleCard
              tone="lime"
              icon={<Stethoscope className="size-6" />}
              title="Я врач / клиника"
              onClick={() => go('home')}
            />
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
            Оценка по фото — информационная и не заменяет очный осмотр.
          </p>
        </div>
      </ScrollArea>
    </div>
  )
}

function RoleCard({
  tone,
  icon,
  title,
  onClick,
}: {
  tone: 'mint' | 'lime'
  icon: React.ReactNode
  title: string
  onClick: () => void
}) {
  const styles =
    tone === 'mint'
      ? 'bg-mint-soft text-mint'
      : 'bg-lime-soft text-lime'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-4 rounded-3xl ${styles} px-5 py-5 text-left transition active:scale-[0.98]`}
    >
      <span className="flex size-12 items-center justify-center rounded-2xl bg-card/70">
        {icon}
      </span>
      <span className="flex-1 text-lg font-extrabold text-foreground">
        {title}
      </span>
      <ChevronRight className="size-5 text-muted-foreground" />
    </button>
  )
}

export function ToothMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
      <path d="M12 3C9.5 3 8.6 4 6.7 4 4.8 4 3 5.4 3 8.2c0 2.2.8 4 1.5 6.4C5 16.6 5.4 21 7 21c1.4 0 1.6-3.2 2.4-5.1.4-1 1.1-1.6 2.6-1.6s2.2.6 2.6 1.6C15.4 17.8 15.6 21 17 21c1.6 0 2-4.4 2.5-6.4.7-2.4 1.5-4.2 1.5-6.4C21 5.4 19.2 4 17.3 4 15.4 4 14.5 3 12 3Z" />
    </svg>
  )
}
