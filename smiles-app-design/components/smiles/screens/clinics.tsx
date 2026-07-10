'use client'

import { useMemo, useState } from 'react'
import { MapPin, Navigation, Heart, ParkingSquare } from 'lucide-react'
import { useApp } from '../app-context'
import { StatusBar, BackButton, Chip } from '../ui'
import { ScrollArea } from '../phone'
import { CLINICS, LOAD_LABEL, type ClinicMarker } from '@/lib/smiles/data'

const LOAD_DOT: Record<ClinicMarker['load'], string> = {
  low: 'bg-success',
  mid: 'bg-warning',
  high: 'bg-destructive',
}

type DistFilter = '2' | '5' | 'all'

export function ClinicsScreen() {
  const { go } = useApp()
  const [dist, setDist] = useState<DistFilter>('all')
  const [parkingOnly, setParkingOnly] = useState(false)
  const [favOnly, setFavOnly] = useState(false)
  const [favs, setFavs] = useState<Record<string, boolean>>(
    Object.fromEntries(CLINICS.map((c) => [c.id, c.favorite])),
  )
  const [selected, setSelected] = useState<string | null>(null)

  const list = useMemo(() => {
    return CLINICS.filter((c) => {
      if (dist === '2' && c.km > 2) return false
      if (dist === '5' && c.km > 5) return false
      if (parkingOnly && !c.parking) return false
      if (favOnly && !favs[c.id]) return false
      return true
    }).sort((a, b) => a.km - b.km)
  }, [dist, parkingOnly, favOnly, favs])

  const selectedClinic = CLINICS.find((c) => c.id === selected)

  const toggleFav = (id: string) =>
    setFavs((f) => ({ ...f, [id]: !f[id] }))

  const route = (address: string) => {
    window.open(
      `https://maps.google.com/?q=${encodeURIComponent(address)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <StatusBar />
      <div className="flex items-center gap-3 px-5 pt-1 pb-2">
        <BackButton onClick={() => go('home')} />
        <h1 className="flex-1 text-lg font-extrabold">Клиники рядом</h1>
      </div>

      {/* filters */}
      <div className="flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none]">
        <Chip active={dist === '2'} onClick={() => setDist('2')}>
          До 2 км
        </Chip>
        <Chip active={dist === '5'} onClick={() => setDist('5')}>
          До 5 км
        </Chip>
        <Chip active={dist === 'all'} onClick={() => setDist('all')}>
          Все
        </Chip>
        <Chip active={parkingOnly} onClick={() => setParkingOnly((v) => !v)}>
          🅿️ Парковка
        </Chip>
        <Chip active={favOnly} onClick={() => setFavOnly((v) => !v)}>
          ♥ Избранные
        </Chip>
      </div>

      <ScrollArea>
        {/* map */}
        <div className="px-5">
          <div
            className="relative h-56 overflow-hidden rounded-3xl border border-border"
            style={{
              backgroundColor: '#dbe7f5',
              backgroundImage:
                'linear-gradient(#c7d8ee 1px, transparent 1px), linear-gradient(90deg, #c7d8ee 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            {/* you are here */}
            <span
              className="absolute size-4 rounded-full border-2 border-white bg-primary shadow"
              style={{ left: '46%', top: '52%' }}
              aria-label="Вы здесь"
            />
            <span
              className="absolute size-10 -translate-x-3 -translate-y-3 rounded-full bg-primary/20"
              style={{ left: '46%', top: '52%' }}
            />
            {CLINICS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelected(c.id)}
                aria-label={c.name}
                className="absolute -translate-x-1/2 -translate-y-full transition active:scale-90"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-full border-2 border-white text-white shadow-md ${LOAD_DOT[c.load]}`}
                >
                  <MapPin className="size-4" fill="currentColor" />
                </span>
              </button>
            ))}

            {/* popup */}
            {selectedClinic && (
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-card p-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-extrabold leading-tight">
                      {selectedClinic.name}
                    </p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      {selectedClinic.km} км · {selectedClinic.min} мин ·{' '}
                      {LOAD_LABEL[selectedClinic.load]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => route(selectedClinic.address)}
                    className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-extrabold text-primary-foreground"
                  >
                    <Navigation className="size-4" />
                    Маршрут
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* legend */}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-success" /> свободно
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-warning" /> умеренно
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive" /> загружено
            </span>
          </div>
        </div>

        {/* list */}
        <div className="grid gap-3 px-5 py-4">
          {list.map((c) => (
            <div
              key={c.id}
              className="rounded-3xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-extrabold">{c.name}</p>
                  <p className="text-sm font-semibold text-muted-foreground">
                    {c.address} · {c.district}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFav(c.id)}
                  aria-label="В избранное"
                  className="shrink-0"
                >
                  <Heart
                    className={`size-6 ${
                      favs[c.id]
                        ? 'fill-destructive text-destructive'
                        : 'text-muted-foreground'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-muted-foreground">
                <span className="font-bold text-foreground">
                  <span className="text-amber-400">★</span> {c.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-4" />
                  {c.km} км · {c.min} мин
                </span>
                {c.parking && (
                  <span className="flex items-center gap-1">
                    <ParkingSquare className="size-4" />
                    парковка
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <span className={`size-2.5 rounded-full ${LOAD_DOT[c.load]}`} />
                  {LOAD_LABEL[c.load]}
                </span>
              </div>

              <button
                type="button"
                onClick={() => route(c.address)}
                className="mt-3 flex items-center gap-1 text-sm font-extrabold text-primary"
              >
                <Navigation className="size-4" />
                Маршрут
              </button>
            </div>
          ))}
          {list.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-muted/50 px-4 py-6 text-center text-sm font-semibold text-muted-foreground">
              Нет клиник по выбранным фильтрам.
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
