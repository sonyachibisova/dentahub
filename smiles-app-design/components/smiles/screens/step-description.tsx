'use client'

import { useApp } from '../app-context'
import { StepHeader, PillButton } from '../ui'
import { ScrollArea } from '../phone'

export function StepDescriptionScreen() {
  const { go, description, set } = useApp()
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="pt-3">
        <StepHeader
          step={3}
          title="Опишите симптомы"
          onBack={() => go('step-photo')}
        />
      </div>
      <ScrollArea>
        <div className="px-5 py-4">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Кратко: когда началось, что усиливает боль, что уже пробовали. Это
            помогает врачам точнее оценить случай.
          </p>
          <textarea
            value={description}
            onChange={(e) => set({ description: e.target.value })}
            rows={7}
            placeholder="Например: ноет нижний зуб справа 3 дня, больно от холодного…"
            className="mt-4 w-full resize-none rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed outline-none focus:border-primary"
          />
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton onClick={() => go('ai')}>Получить AI-оценку</PillButton>
      </div>
    </div>
  )
}
