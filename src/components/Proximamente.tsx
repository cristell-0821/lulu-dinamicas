import ContactoWhatsApp from './ContactoWhatsApp'
import Footer from './Footer'
import Ganadores from './Ganadores'
import Icon from './Icon'
import PasosCanal from './PasosCanal'
import { WHATSAPP_CHANNEL, YOUTUBE } from '../config'

const WA_PATH =
  'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.1c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.17.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.35-5.16-4.55-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z'

const beneficios = [
  ['event', 'Fecha del sorteo', 'bg-amarillo text-on-amarillo'],
  ['redeem', 'Premios', 'bg-morado text-white'],
  ['task_alt', 'Cómo participar', 'bg-turquesa text-on-turquesa'],
  ['emoji_events', 'Resultados al instante', 'bg-amarillo text-on-amarillo'],
]

export default function Proximamente() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-web-bg">
      {/* HERO */}
      <header className="cosmic-bg relative w-full min-h-[640px] md:min-h-[760px] flex flex-col overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-web-bg to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-8 py-6 flex flex-col flex-1 gap-4">
          <nav className="flex items-center justify-between gap-4" aria-label="Principal">
            <img src="/img/logo.png" alt="Lulu Dinámicas" className="w-24 md:w-36 h-auto" />
            <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer"
              className="hidden md:inline-flex min-h-11 px-5 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold items-center">
              Únete al canal
            </a>
          </nav>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center py-4 md:py-8">
            {/* Texto */}
            <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
              <span className="px-4 py-1 rounded-full bg-amarillo text-on-amarillo text-xs font-extrabold uppercase tracking-widest">
                Nueva dinámica
              </span>
              <h1 className="font-impact uppercase text-[3.4rem] leading-[0.95] sm:text-7xl lg:text-[4.4rem] xl:text-[6rem] tracking-wide text-shadow-hero">
                Próxima<span className="text-amarillo">mente</span>
              </h1>
              <p className="font-impact uppercase text-xl md:text-3xl leading-tight text-fondo-lila tracking-wide text-shadow-hero max-w-xl">
                Se viene la siguiente dinámica con nuevos premios
              </p>
              <p className="font-bold text-text-light-muted text-pretty max-w-lg">
                La anterior ya finalizó. ¡Gracias por participar! <strong className="text-white">Únete al canal de WhatsApp</strong> para ser el primero en enterarte.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full sm:w-auto">
                <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer"
                  className="glow-whatsapp w-full sm:w-auto min-h-14 px-8 rounded-full bg-[#25D366] text-[#052e16] text-lg font-extrabold inline-flex items-center justify-center gap-3 transition-transform active:scale-95">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
                  Unirme al canal
                </a>
                <a href={YOUTUBE} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-bold text-text-light-muted underline underline-offset-4 hover:text-white">
                  También en YouTube
                </a>
              </div>
            </div>

            {/* Visual misterioso */}
            <div className="order-1 lg:order-2 flex justify-center" aria-hidden="true">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[30rem] lg:h-[30rem]">
                <div className="absolute inset-0 rounded-full spotlight" />
                <div className="absolute inset-[12%] rounded-full ring-4 ring-amarillo/40 bg-gradient-to-br from-morado via-morado-oscuro to-web-surface flex items-center justify-center shadow-[0_0_80px_rgba(139,0,176,.6)] float-a">
                  <Icon name="redeem" fill className="text-amarillo drop-shadow-[0_8px_24px_rgba(255,209,26,.45)] text-[5rem] sm:text-[6.5rem] lg:text-[11rem]" size="clamp(5rem, 14vw, 11rem)" />
                </div>
                <span className="float-b absolute top-[4%] right-[10%] w-12 h-12 lg:w-20 lg:h-20 rounded-full bg-amarillo text-on-amarillo font-impact text-3xl lg:text-5xl flex items-center justify-center glow-yellow">?</span>
                <span className="float-c absolute bottom-[10%] left-[2%] w-10 h-10 lg:w-16 lg:h-16 rounded-full bg-turquesa text-on-turquesa font-impact text-2xl lg:text-4xl flex items-center justify-center glow-teal">?</span>
                <span className="float-a absolute bottom-[2%] right-[14%] w-9 h-9 lg:w-14 lg:h-14 rounded-full bg-morado text-white font-impact text-xl lg:text-3xl flex items-center justify-center glow-purple">?</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col gap-20 md:gap-28 pb-20">
        {/* Qué vas a encontrar */}
        <section className="max-w-6xl w-full mx-auto px-5 md:px-8 flex flex-col items-center gap-8 pt-6">
          <div className="text-center flex flex-col gap-1">
            <span className="text-xs font-extrabold text-amarillo uppercase tracking-widest">Importante</span>
            <h2 className="font-impact uppercase text-4xl md:text-6xl tracking-wide">Todo se publica en el canal</h2>
            <p className="font-bold text-text-light-muted">Si no estás dentro, <strong className="text-white">te puedes perder la dinámica</strong>.</p>
          </div>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 w-full">
            {beneficios.map(([icon, texto, cls]) => (
              <li key={texto} className="flex flex-col items-center text-center gap-3">
                <span className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center ${cls}`}>
                  <Icon name={icon} size={36} />
                </span>
                <span className="font-display text-lg font-extrabold leading-tight">{texto}</span>
              </li>
            ))}
          </ul>
        </section>

        <Ganadores />

        <div className="px-5 md:px-8 flex justify-center">
          <PasosCanal />
        </div>

        {/* Formulario */}
        <section className="whatsapp-band w-full py-12">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <ContactoWhatsApp embebido sinCard descripcion="Deja tu número y te escribiremos directo para unirte al canal." />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
