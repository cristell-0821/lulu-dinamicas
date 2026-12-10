import Icon from './Icon'
import { TELEGRAM } from '../config'

const items = [
  ['location_on', 'Solo Perú'],
  ['verified_user', 'Mayores de 18 años'],
  ['event_available', 'Cierre según participación'],
  ['live_tv', 'Ganadores en el live'],
]

export default function Condiciones() {
  return (
    <section id="condiciones" className="max-w-6xl w-full mx-auto px-5 md:px-8 flex flex-col gap-6 scroll-mt-6">
      <div className="flex flex-col gap-4 border-b border-fondo-lila/15 pb-6">
        <h2 className="font-display text-xl font-extrabold">Condiciones de participación</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map(([icon, t]) => (
            <li key={t} className="flex items-center gap-2">
              <Icon name={icon} className="text-amarillo shrink-0" />
              <span className="text-sm font-semibold text-text-light-muted">{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-full bg-turquesa text-on-turquesa flex items-center justify-center shrink-0"><Icon name="support_agent" /></span>
          <div>
            <h2 className="font-display text-xl font-extrabold">¿Necesitas ayuda?</h2>
            <p className="text-sm font-semibold text-text-light-muted">Escríbenos directo si tienes dudas con tu ticket.</p>
          </div>
        </div>
        <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="min-h-12 px-6 rounded-full bg-white text-morado-oscuro font-extrabold inline-flex items-center justify-center gap-2 transition-transform active:scale-95">
          <Icon name="send" className="text-morado" /> Escribir por Telegram
        </a>
      </div>
    </section>
  )
}
