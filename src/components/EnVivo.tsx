import { SORTEO_TEXTO_LARGO, YOUTUBE } from '../config'

export default function EnVivo() {
  return (
    <section id="en-vivo" className="max-w-3xl w-full mx-auto px-5 md:px-8 scroll-mt-6 flex flex-col items-center text-center gap-4">
      <span className="w-16 h-16 rounded-2xl bg-white text-[#FF0000] flex items-center justify-center shadow-[0_0_40px_rgba(255,0,0,.35)]" aria-hidden="true">
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      </span>
      <span className="text-xs font-extrabold text-turquesa uppercase tracking-widest">Sorteo en vivo</span>
      <h2 className="font-impact uppercase text-3xl md:text-5xl tracking-wide -mt-2">Mira el sorteo por YouTube</h2>
      <p className="font-bold text-text-light-muted text-pretty max-w-xl">
        Los ganadores se eligen en directo el <strong className="text-white">{SORTEO_TEXTO_LARGO}</strong>. Suscríbete y activa la campanita para no perdértelo.
      </p>
      <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="mt-2 min-h-13 px-8 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold inline-flex items-center justify-center transition-transform active:scale-95">
        Ir al canal de YouTube
      </a>
    </section>
  )
}
