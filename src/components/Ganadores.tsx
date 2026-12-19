import Icon from './Icon'
import { DRIVE_TRANSFERENCIAS } from '../config'

const ganadores = [
  { img: '/img/ganador-iphone.webp', alt: 'Ganadora del iPhone 17 mostrando la caja del premio', label: 'Ganadora del', premio: 'iPhone 17 negro', pos: 'object-[50%_35%]' },
  { img: '/img/ganador-scooter.webp', alt: 'Ganadores del scooter eléctrico Xiaomi junto a la caja del premio', label: 'Ganadores del', premio: 'Scooter eléctrico', pos: 'object-center' },
  { img: '/img/ganador-laptop.webp', alt: 'Ganadores de la laptop gamer HP Victus con la caja del premio', label: 'Ganadores de la', premio: 'Laptop gamer', pos: 'object-center' },
]

export default function Ganadores() {
  return (
    <section id="ganadores" className="w-full max-w-6xl mx-auto px-5 md:px-8 flex flex-col items-center gap-8 scroll-mt-6">
      <div className="flex flex-col items-center text-center gap-2">
        <span className="text-xs font-extrabold text-amarillo uppercase tracking-widest">Dinámica anterior</span>
        <h2 className="font-impact uppercase text-4xl md:text-6xl tracking-wide">Historial de ganadores</h2>
        <p className="font-bold text-text-light-muted">Ellos ya se llevaron su premio. ¡El próximo puedes ser tú!</p>
      </div>

      {/* móvil: carrusel deslizable · escritorio: 3 columnas */}
      <ul className="w-full flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-4 md:pb-0">
        {ganadores.map((g) => (
          <li key={g.img} className="snap-center shrink-0 w-[78%] sm:w-[55%] md:w-auto">
            <figure className="group relative aspect-[3/4] overflow-hidden rounded-3xl ring-2 ring-fondo-lila/25 shadow-[0_20px_50px_rgba(12,0,20,.5)]">
              <img src={g.img} alt={g.alt} loading="lazy" width={800} height={1067}
                className={`w-full h-full object-cover ${g.pos} transition-transform duration-500 md:group-hover:scale-105`} />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-web-bg/90 to-transparent pointer-events-none" />
              <figcaption className="absolute inset-x-0 bottom-4 flex flex-col items-center gap-1 px-3 text-center">
                <span className="px-3 py-0.5 rounded-full bg-morado text-white text-xs font-extrabold">{g.label}</span>
                <span className="px-4 py-1 rounded-full bg-amarillo text-on-amarillo font-display text-lg font-extrabold shadow-lg">{g.premio}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="w-full max-w-2xl ticket-strip rounded-3xl px-5 md:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-extrabold text-turquesa uppercase tracking-widest">Transparencia</span>
          <h3 className="font-display text-xl font-extrabold">Captura de transferencias</h3>
          <p className="text-sm font-semibold text-text-light-muted">Mira las capturas de los pagos a los ganadores.</p>
        </div>
        <a href={DRIVE_TRANSFERENCIAS} target="_blank" rel="noopener noreferrer"
          className="min-h-12 px-6 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold inline-flex items-center justify-center gap-2 transition-transform active:scale-95 shrink-0">
          <Icon name="folder_open" /> Ver capturas
        </a>
      </div>
    </section>
  )
}
