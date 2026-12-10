import { useState } from 'react'
import Icon from './Icon'
import { TELEGRAM, YAPE_NAME, YAPE_NUMBER } from '../config'

export default function ComoParticipar() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try { await navigator.clipboard.writeText(YAPE_NUMBER) } catch { /* sin permiso */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="como-participar" className="max-w-6xl w-full mx-auto px-5 md:px-8 flex flex-col gap-6 scroll-mt-6">
      <div className="flex flex-col items-center text-center gap-1">
        <h2 className="font-impact uppercase text-3xl md:text-4xl tracking-wide">Cómo participar en 3 pasos</h2>
        <p className="text-text-light-muted font-bold">Sin registros, sin login y sin formularios.</p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 pt-3">
        <div className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-amarillo via-morado to-turquesa opacity-60" />
        <Step n={1} cls="bg-amarillo text-on-amarillo glow-yellow" title={<>Yapea <span className="text-amarillo">S/2</span> por ticket</>}>
          Al <strong className="text-white">{YAPE_NUMBER}</strong> (a nombre de <strong className="text-white">{YAPE_NAME}</strong>)
        </Step>
        <Step n={2} cls="bg-morado text-white glow-purple" title="Pon tus datos en la descripción">
          Escribe <strong className="text-white">nombres completos y celular</strong>. Ej: Sofía Quispe - 987654321
        </Step>
        <Step n={3} cls="bg-turquesa text-on-turquesa glow-teal" title="Listo, ya participas">
          No necesitas enviar captura. Tus tickets quedan registrados automáticamente.
        </Step>
      </div>

      <div className="ticket-strip rounded-3xl px-5 md:px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-morado text-xs font-extrabold self-start">YAPE OFICIAL</span>
          <div className="flex flex-col">
            <span className="font-display text-4xl font-extrabold tabular-nums">{YAPE_NUMBER}</span>
            <span className="text-sm font-semibold text-text-light-muted">A nombre de <strong className="text-white">{YAPE_NAME}</strong> • S/2 por ticket</span>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <span className="font-extrabold text-amarillo">A más tickets, más oportunidades de ganar</span>
          <button type="button" onClick={copy} className="min-h-13 px-6 rounded-full bg-turquesa text-on-turquesa glow-teal font-extrabold inline-flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer shrink-0">
            <Icon name={copied ? 'check_circle' : 'content_copy'} />
            {copied ? '¡Número copiado!' : 'Copiar número'}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-center">
        <Icon name="info" className="text-amarillo shrink-0" />
        <p className="text-sm font-semibold text-text-light-muted">
          ¿Pagas con Plin u olvidaste tus datos? Envía tu captura, nombre y celular por{' '}
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="text-amarillo underline font-extrabold">Telegram</a>.
        </p>
      </div>
    </section>
  )
}

function Step({ n, cls, title, children }: { n: number; cls: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative flex flex-col items-center text-center gap-3">
      <span className={`w-12 h-12 rounded-full font-display text-2xl font-extrabold flex items-center justify-center ${cls}`}>{n}</span>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="text-sm font-semibold text-text-light-muted text-pretty">{children}</p>
    </div>
  )
}
