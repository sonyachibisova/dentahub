'use client'

import { useApp } from '../app-context'
import { StepHeader, PillButton } from '../ui'
import { ScrollArea } from '../phone'
import { PROBLEMS } from '@/lib/smiles/data'

export function StepProblemScreen() {
  const { go, problemId, set } = useApp()
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="pt-3">
        <StepHeader
          step={1}
          title="Что вас беспокоит?"
          onBack={() => go('home')}
        />
      </div>
      <ScrollArea>
        <div className="grid grid-cols-2 gap-3 px-5 py-4">
          {PROBLEMS.map((p) => {
            const active = problemId === p.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => set({ problemId: p.id })}
                className={`flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition active:scale-[0.98] ${
                  active
                    ? 'border-primary bg-info-soft/60'
                    : 'border-border bg-card'
                }`}
              >
                <span className="text-2xl">{p.emoji}</span>
                <span className="text-sm font-bold leading-snug">{p.label}</span>
              </button>
            )
          })}
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <PillButton disabled={!problemId} onClick={() => go('step-photo')}>
          Далее
        </PillButton>
      </div>
    </div>
  )
}
