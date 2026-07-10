'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import type { Screen } from '@/lib/smiles/data'

type AppState = {
  screen: Screen
  problemId: string | null
  photos: string[]
  description: string
  selectedOfferId: string | null
  scanUploaded: boolean
  go: (s: Screen) => void
  set: (patch: Partial<Omit<AppState, 'go' | 'set'>>) => void
  reset: () => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('onboarding')
  const [problemId, setProblemId] = useState<string | null>(null)
  const [photos, setPhotos] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null)
  const [scanUploaded, setScanUploaded] = useState(false)

  const go = useCallback((s: Screen) => {
    setScreen(s)
    if (typeof window !== 'undefined') {
      const el = document.getElementById('smiles-scroll')
      if (el) el.scrollTo({ top: 0 })
    }
  }, [])

  const set = useCallback(
    (patch: Partial<Omit<AppState, 'go' | 'set'>>) => {
      if ('problemId' in patch) setProblemId(patch.problemId ?? null)
      if ('photos' in patch) setPhotos(patch.photos ?? [])
      if ('description' in patch) setDescription(patch.description ?? '')
      if ('selectedOfferId' in patch)
        setSelectedOfferId(patch.selectedOfferId ?? null)
      if ('scanUploaded' in patch) setScanUploaded(!!patch.scanUploaded)
    },
    [],
  )

  const reset = useCallback(() => {
    setProblemId(null)
    setPhotos([])
    setDescription('')
    setSelectedOfferId(null)
  }, [])

  return (
    <AppContext.Provider
      value={{
        screen,
        problemId,
        photos,
        description,
        selectedOfferId,
        scanUploaded,
        go,
        set,
        reset,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
