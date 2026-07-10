'use client'

import { useRef } from 'react'
import {
  ChevronRight,
  FileText,
  Lock,
  Trash2,
  Upload,
  Map as MapIcon,
  HeartPulse,
  Clock3,
} from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, SectionTitle, BackButton } from '../ui'
import { ScrollArea, BottomNav } from '../phone'
import { ToothMark } from './onboarding'

export function HomeScreen() {
  const { go, scanUploaded, set } = useApp()
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <ScrollArea>
        <div className="flex items-center justify-between px-5 pt-2 pb-1">
          <BackButton onClick={() => go('onboarding')} />
          <span className="flex size-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <ToothMark />
          </span>
        </div>

        <div className="px-5 pb-28 pt-2">
          <h1 className="text-2xl font-extrabold">Здравствуйте 👋</h1>
          <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
            Опишите проблему и получите варианты лечения от врачей вашего
            региона.
          </p>

          {/* reminder banner */}
          <button
            type="button"
            onClick={() => go('health')}
            className="mt-4 flex w-full items-center gap-3 rounded-3xl bg-warning-soft px-4 py-4 text-left transition active:scale-[0.98]"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-card text-warning">
              <Clock3 className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-extrabold text-foreground">
                Пора на профессиональную гигиену
              </span>
              <span className="block text-sm font-semibold text-muted-foreground">
                последняя была 4 мес назад
              </span>
            </span>
            <ChevronRight className="size-5 text-warning" />
          </button>

          {/* new request main card */}
          <div className="mt-4 rounded-[28px] bg-mint p-6 text-mint-foreground shadow-xl shadow-mint/25">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
              🦷
            </span>
            <h2 className="mt-4 text-2xl font-extrabold">Новая заявка</h2>
            <p className="mt-2 text-pretty leading-relaxed text-mint-foreground/90">
              Выберите проблему, сделайте фото — AI даст предварительную оценку,
              а врачи предложат план и цену.
            </p>
            <button
              type="button"
              onClick={() => go('step-problem')}
              className="mt-5 flex h-13 w-full items-center justify-center rounded-full bg-card py-3.5 text-base font-extrabold text-mint transition active:scale-[0.98]"
            >
              Создать заявку
            </button>
          </div>

          {/* medical record */}
          <section className="mt-6">
            <SectionTitle>Медицинская карта</SectionTitle>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Загрузите КТ или панорамный снимок — врач увидит его при
              рассмотрении заявки, и оценка будет точнее.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={() => set({ scanUploaded: true })}
            />
            {!scanUploaded ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-info-soft/50 py-4 font-extrabold text-primary transition active:scale-[0.98]"
              >
                <Upload className="size-5" />
                Загрузить КТ / снимок
              </button>
            ) : (
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-info-soft text-primary">
                  <FileText className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block truncate font-bold">
                    ct-scan-panorama.jpg
                  </span>
                  <span className="block text-xs font-semibold text-success">
                    ✓ Загружен · виден врачу
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => set({ scanUploaded: false })}
                  className="flex items-center gap-1 text-sm font-bold text-destructive"
                >
                  <Trash2 className="size-4" />
                  Удалить
                </button>
              </div>
            )}
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="size-3.5" />
              Медицинские данные хранятся в защищённом виде.
            </p>
          </section>

          {/* health + map cards */}
          <div className="mt-6 grid gap-3">
            <NavCard
              tone="mint-soft"
              icon={<HeartPulse className="size-5 text-mint" />}
              title="Моё здоровье"
              subtitle="История лечения, этапы, напоминания · 350 баллов (Серебро)"
              onClick={() => go('health')}
            />
            <NavCard
              tone="info-soft"
              icon={<MapIcon className="size-5 text-primary" />}
              title="Клиники рядом на карте"
              subtitle="Фильтр по расстоянию, загруженность, маршрут"
              onClick={() => go('clinics')}
            />
          </div>

          {/* my requests empty */}
          <section className="mt-6">
            <SectionTitle>Мои заявки</SectionTitle>
            <div className="mt-3 rounded-2xl border border-dashed border-border bg-muted/50 px-4 py-6 text-center text-sm font-semibold text-muted-foreground">
              Пока заявок нет. Создайте первую выше.
            </div>
          </section>
        </div>
      </ScrollArea>
      <BottomNav current="home" />
    </div>
  )
}

function NavCard({
  tone,
  icon,
  title,
  subtitle,
  onClick,
}: {
  tone: 'mint-soft' | 'info-soft'
  icon: React.ReactNode
  title: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 rounded-3xl border border-border bg-card px-4 py-4 text-left transition active:scale-[0.98]"
    >
      <span
        className={`flex size-11 items-center justify-center rounded-2xl bg-${tone}`}
      >
        {icon}
      </span>
      <span className="flex-1">
        <span className="block font-extrabold">{title}</span>
        <span className="block text-sm leading-snug text-muted-foreground">
          {subtitle}
        </span>
      </span>
      <ChevronRight className="size-5 text-muted-foreground" />
    </button>
  )
}
