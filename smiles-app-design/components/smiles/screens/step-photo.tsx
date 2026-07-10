'use client'

import { Camera, Plus, X } from 'lucide-react'
import { useApp } from '../app-context'
import { StepHeader, PillButton } from '../ui'
import { ScrollArea } from '../phone'

const TONES = ['bg-info-soft', 'bg-mint-soft', 'bg-warning-soft', 'bg-lavender-soft', 'bg-lime-soft']

export function StepPhotoScreen() {
  const { go, photos, set } = useApp()

  const addPhoto = () => {
    if (photos.length >= 5) return
    set({ photos: [...photos, `photo-${Date.now()}`] })
  }
  const removePhoto = (id: string) => {
    set({ photos: photos.filter((p) => p !== id) })
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="pt-3">
        <StepHeader
          step={2}
          title="Сделайте 3–5 фото проблемной зоны"
          onBack={() => go('step-problem')}
        />
      </div>
      <ScrollArea>
        <div className="px-5 py-4">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Снимайте при хорошем свете, держите телефон близко. Чем чётче снимки,
            тем точнее оценка.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {photos.map((id, i) => (
              <div
                key={id}
                className={`relative flex aspect-square items-center justify-center rounded-2xl ${TONES[i % TONES.length]}`}
              >
                <span className="text-3xl">🦷</span>
                <button
                  type="button"
                  onClick={() => removePhoto(id)}
                  aria-label="Удалить фото"
                  className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow"
                >
                  <X className="size-3.5" strokeWidth={3} />
                </button>
              </div>
            ))}
            {photos.length < 5 && (
              <button
                type="button"
                onClick={addPhoto}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-primary/40 text-primary transition active:scale-95"
              >
                <Plus className="size-6" />
                <span className="text-xs font-bold">Добавить</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card py-3.5 font-bold text-foreground transition active:scale-[0.98]"
          >
            <Camera className="size-5" />
            Сделать фото камерой
          </button>
        </div>
      </ScrollArea>
      <div className="border-t border-border/60 bg-card px-5 py-4">
        <p className="mb-3 text-center text-sm font-bold text-muted-foreground">
          Добавлено фото: {photos.length}
        </p>
        <PillButton
          disabled={photos.length === 0}
          onClick={() => go('step-description')}
        >
          Далее
        </PillButton>
      </div>
    </div>
  )
}
