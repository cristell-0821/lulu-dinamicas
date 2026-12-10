import Countdown from './Countdown'
import Icon from './Icon'

// Menú de navegación desactivado (ver bloque comentado en el nav)
/* const links = [
  ['#premios', 'Premios'],
  ['#como-participar', 'Cómo participar'],
  ['#whatsapp', 'WhatsApp'],
  ['#condiciones', 'Condiciones'],
] */

export default function Hero() {
  return (
    <header className="relative w-full min-h-[560px] md:min-h-[660px] flex flex-col overflow-hidden bg-web-bg">
      <picture>
        <source media="(min-width: 768px)" srcSet="/img/hero_desktop_c_smico.jpeg" />
        <img src="/img/hero_m_vil_c_smico.jpeg" alt="" className="absolute inset-0 w-full h-full object-cover object-right" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-r from-web-bg/80 via-web-bg/30 to-transparent md:from-web-bg/50" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-web-bg to-transparent" />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-8 py-6 flex flex-col flex-1 gap-6">
        <nav className="flex items-center justify-between gap-4" aria-label="Navegación principal">
          <img src="/img/logo.png" alt="Lulu Dinámicas" className="w-24 md:w-32 h-auto" />
          {/* <div className="hidden md:flex bg-white text-on-blanco rounded-full px-6 py-2 items-center gap-6 white-card">
            <a href="#" className="text-xs font-extrabold text-morado">Inicio</a>
            {links.map(([href, label]) => (
              <a key={href} href={href} className="text-xs font-extrabold hover:text-morado transition-colors">{label}</a>
            ))}
          </div> */}
          <a href="#como-participar" className="min-h-11 px-5 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold text-sm md:text-base inline-flex items-center">
            Participar por S/2
          </a>
        </nav>

        <div className="max-w-xl flex flex-col items-start gap-2 my-auto py-6">
          <h1 className="font-impact uppercase text-5xl sm:text-6xl md:text-[5.5rem] leading-[0.94] tracking-wide text-shadow-hero">
            Gana con <span className="text-amarillo tabular-nums">2 soles</span>
          </h1>
          <p className="font-impact uppercase text-xl md:text-[1.6rem] leading-tight text-fondo-lila tracking-wide text-shadow-hero">
            Llévate un iPhone 17, laptop gamer, scooters o efectivo
          </p>
          <a href="#como-participar" className="mt-3 min-h-13 px-6 py-3 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold inline-flex items-center gap-2 transition-transform active:scale-95">
            ¡Quiero participar! <Icon name="arrow_downward" />
          </a>
          <div className="mt-5"><Countdown /></div>
        </div>
      </div>
    </header>
  )
}
