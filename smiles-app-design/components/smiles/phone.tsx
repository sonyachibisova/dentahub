'use client'

import type { ReactNode } from 'react'
import { Home, ClipboardList, HeartPulse, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useApp } from './app-context'
import type { Screen } from '@/lib/smiles/data'

export function PhoneShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-0 sm:p-6">
      <div className="relative flex h-screen w-full max-w-[420px] flex-col overflow-hidden bg-card shadow-2xl shadow-slate-400/30 sm:h-[860px] sm:rounded-[44px] sm:border-8 sm:border-slate-900/90">
        {children}
      </div>
    </main>
  )
}

const NAV: { id: string; label: string; icon: typeof Home; screen: Screen }[] = [
  { id: 'home', label: 'Главная', icon: Home, screen: 'home' },
  { id: 'requests', label: 'Мои заявки', icon: ClipboardList, screen: 'home' },
  { id: 'health', label: 'Здоровье', icon: HeartPulse, screen: 'health' },
  { id: 'profile', label: 'Профиль', icon: User, screen: 'home' },
]

export function BottomNav({ current }: { current: string }) {
  const { go } = useApp()
  return (
    <nav className="flex items-center justify-around border-t border-border/70 bg-card px-2 pt-2 pb-6">
      {NAV.map((item) => {
        const active = item.id === current
        const Icon = item.icon
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => go(item.screen)}
            className={cn(
              'flex flex-1 flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] font-bold transition',
              active ? 'text-primary' : 'text-muted-foreground',
            )}
          >
            <Icon className={cn('size-5', active && 'fill-primary/15')} />
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}

export function ScrollArea({ children }: { children: ReactNode }) {
  return (
    <div
      id="smiles-scroll"
      className="flex flex-1 flex-col overflow-y-auto overscroll-contain"
    >
      {children}
    </div>
  )
}
