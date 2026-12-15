import { useState } from 'react'
import Icon from './Icon'

const SHEETS_URL = import.meta.env.VITE_SHEETS_URL as string | undefined

export default function ContactoWhatsApp({
  descripcion = 'Coloca tu número aquí y te escribiremos directo para confirmar tu participación.',
  embebido = false,
  sinCard = false,
}: { descripcion?: string; embebido?: boolean; sinCard?: boolean }) {
  const [feedback, setFeedback] = useState('')
  const [phone, setPhone] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 9) {
      setFeedback('Ingresa un número de celular válido de 9 dígitos.')
      return
    }
    if (!SHEETS_URL) {
      setFeedback('Formulario no disponible por ahora. Escríbenos por Telegram.')
      return
    }
    setSending(true)
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 12000)
    try {
      // GET + no-cors: Apps Script no devuelve cabeceras CORS y los POST se cuelgan por su redirección
      await fetch(`${SHEETS_URL}?phone=${encodeURIComponent(digits)}`, { mode: 'no-cors', signal: ctrl.signal })
      setFeedback(`¡Listo! Recibimos tu número (${digits}). Te escribiremos pronto por WhatsApp.`)
      setPhone('')
    } catch {
      setFeedback('No pudimos enviar tu número. Revisa tu conexión e inténtalo de nuevo.')
    } finally {
      clearTimeout(timer)
      setSending(false)
    }
  }

  return (
    <section id="contacto-whatsapp" className={embebido ? 'w-full scroll-mt-6' : 'max-w-6xl w-full mx-auto px-5 md:px-8 scroll-mt-6'}>
        <div className={`${sinCard ? '' : 'ticket-strip rounded-3xl px-5 md:px-6 py-6'} grid grid-cols-1 md:grid-cols-2 gap-6 items-center`}>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-extrabold text-turquesa uppercase tracking-widest">Atención directa</span>
            <h2 className="font-display text-xl font-extrabold">¿No pudiste entrar al canal de WhatsApp?</h2>
            <p className="text-sm font-semibold text-text-light-muted">{descripcion}</p>
          </div>
          <form onSubmit={submit} className="flex flex-col gap-2">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="phone" className="sr-only">Número de WhatsApp</label>
              <input id="phone" type="tel" inputMode="numeric" maxLength={12} required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Ej: 987 654 321"
                className="flex-1 min-h-13 px-6 rounded-full bg-web-bg border border-fondo-lila/30 font-bold placeholder:text-text-light-muted/60 focus:outline-none focus:border-turquesa" />
              <button type="submit" disabled={sending} className="disabled:opacity-60 min-h-13 px-6 rounded-full bg-turquesa text-on-turquesa glow-teal font-extrabold inline-flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer">
                {sending ? 'Enviando…' : 'Enviar número'} <Icon name="send" />
              </button>
            </div>
            {feedback && <p role="status" className="text-sm font-semibold text-amarillo">{feedback}</p>}
          </form>
        </div>
    </section>
  )
}
