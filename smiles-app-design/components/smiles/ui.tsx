'use client'

import type { ReactNode } from 'react'
import { ChevronLeft, Signal, Wifi, BatteryFull } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StatusBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const color = tone === 'light' ? 'text-white' : 'text-foreground'
  return (
    <div
      className={cn(
        'flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-bold',
        color,
      )}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="size-3.5" />
        <Wifi className="size-3.5" />
        <BatteryFull className="size-4" />
      </div>
    </div>
  )
}

export function BackButton({
  onClick,
  tone = 'dark',
}: {
  onClick: () => void
  tone?: 'dark' | 'light'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Назад"
      className={cn(
        'flex size-9 items-center justify-center rounded-full transition active:scale-95',
        tone === 'light'
          ? 'bg-white/20 text-white'
          : 'bg-muted text-foreground',
      )}
    >
      <ChevronLeft className="size-5" />
    </button>
  )
}

export function ScreenHeader({
  title,
  onBack,
  right,
}: {
  title: string
  onBack?: () => void
  right?: ReactNode
}) {
  return (
    <div className="flex items-center gap-3 px-5 pt-2 pb-3">
      {onBack ? <BackButton onClick={onBack} /> : <span className="size-9" />}
      <h1 className="flex-1 text-balance text-lg font-extrabold">{title}</h1>
      {right ?? <span className="size-9" />}
    </div>
  )
}

export function StepHeader({
  step,
  title,
  onBack,
}: {
  step: number
  title: string
  onBack: () => void
}) {
  return (
    <div className="px-5 pt-2 pb-1">
      <div className="mb-3 flex items-center gap-3">
        <BackButton onClick={onBack} />
        <span className="text-sm font-bold text-muted-foreground">
          Шаг {step} из 4
        </span>
      </div>
      <div className="mb-4 flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition',
              i <= step ? 'bg-primary' : 'bg-border',
            )}
          />
        ))}
      </div>
      <h1 className="text-balance text-2xl font-extrabold leading-tight">
        {title}
      </h1>
    </div>
  )
}

export function StickyFooter({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 mt-auto border-t border-border/60 bg-card/85 px-5 py-4 backdrop-blur">
      {children}
    </div>
  )
}

export function PillButton({
  children,
  onClick,
  disabled,
  variant = 'primary',
  type = 'button',
  className,
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'mint' | 'danger' | 'ghost' | 'success'
  type?: 'button' | 'submit'
  className?: string
}) {
  const variants: Record<string, string> = {
    primary: 'bg-primary text-primary-foreground shadow-lg shadow-primary/25',
    mint: 'bg-mint text-mint-foreground shadow-lg shadow-mint/25',
    success: 'bg-success text-white shadow-lg shadow-success/25',
    danger: 'bg-destructive text-destructive-foreground shadow-lg shadow-destructive/25',
    ghost: 'bg-muted text-foreground',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-extrabold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none',
        variants[variant],
        className,
      )}
    >
      {children}
    </button>
  )
}

export function Chip({
  children,
  active,
  onClick,
  tone = 'primary',
}: {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  tone?: 'primary' | 'mint' | 'neutral'
}) {
  const activeTone: Record<string, string> = {
    primary: 'bg-primary text-primary-foreground border-primary',
    mint: 'bg-mint text-mint-foreground border-mint',
    neutral: 'bg-foreground text-background border-foreground',
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition active:scale-95',
        active
          ? activeTone[tone]
          : 'border-border bg-card text-muted-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2 className={cn('text-lg font-extrabold', className)}>{children}</h2>
  )
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 font-bold text-foreground">
      <span className="text-amber-400">★</span>
      {rating.toFixed(1)}
    </span>
  )
}
