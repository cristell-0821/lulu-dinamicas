import { useEffect, useState } from 'react'
import { SORTEO_DATE, SORTEO_TEXTO_CORTO } from '../config'

const target = new Date(SORTEO_DATE).getTime()

function diff() {
  const ms = Math.max(0, target - Date.now())
  return {
    ms,
    d: Math.floor(ms / 86400000),
    h: Math.floor(ms / 3600000) % 24,
    m: Math.floor(ms / 60000) % 60,
    s: Math.floor(ms / 1000) % 60,
  }
}

export default function Countdown() {
  const [t, setT] = useState(diff)

  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  if (t.ms === 0) {
    return (
      <div className="px-5 py-3 rounded-2xl bg-amarillo text-on-amarillo font-extrabold glow-yellow">
        ¡El sorteo es hoy! Sintoniza el live
      </div>
    )
  }

  const units: [number, string][] = [[t.d, 'Días'], [t.h, 'Horas'], [t.m, 'Min'], [t.s, 'Seg']]

  return (
    <div className="flex flex-col gap-2" role="timer" aria-label="Cuenta regresiva para el sorteo">
      <span className="text-xs font-extrabold uppercase tracking-widest text-amarillo">
        Sorteo en vivo • {SORTEO_TEXTO_CORTO}
      </span>
      <div className="flex gap-2 md:gap-3">
        {units.map(([n, label]) => (
          <div key={label} className="w-16 md:w-20 py-2 rounded-2xl bg-web-bg/70 backdrop-blur subtle-border flex flex-col items-center">
            <span className="font-impact text-3xl md:text-4xl leading-none tabular-nums">{String(n).padStart(2, '0')}</span>
            <span className="text-[10px] md:text-xs font-extrabold uppercase text-text-light-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
