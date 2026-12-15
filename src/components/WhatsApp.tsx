import ContactoWhatsApp from './ContactoWhatsApp'
import { WHATSAPP_CHANNEL } from '../config'

export default function WhatsApp() {
  return (
    <>
      <section id="whatsapp" className="whatsapp-band w-full py-12 scroll-mt-6">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-start gap-3">
            <span className="px-3 py-1 rounded-full bg-amarillo text-on-amarillo text-xs font-extrabold uppercase tracking-wider">Paso importante • Obligatorio</span>
            <h2 className="font-impact uppercase text-3xl md:text-4xl tracking-wide">Únete al canal de WhatsApp</h2>
            <p className="text-text-light-muted font-bold text-pretty">
              Es importante unirte para <strong className="text-white">confirmar tu participación</strong>, enterarte de la fecha del live y ver los resultados al instante.
            </p>
            <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer" className="min-h-13 px-6 rounded-full bg-morado glow-purple font-extrabold inline-flex items-center gap-2 transition-transform active:scale-95">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.1c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.17.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.35-5.16-4.55-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z" />
              </svg>
              Unirme al canal
            </a>
          </div>

          <div className="md:border-l border-fondo-lila/20 md:pl-8 flex flex-col gap-3">
            <h3 className="font-display text-lg font-bold text-amarillo">¿No te abre desde TikTok?</h3>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {[
                ['/img/paso-navegador-1.png', 'Toca los tres puntitos arriba a la derecha', 'Captura del canal con el menú de tres puntos resaltado'],
                ['/img/paso-navegador-2.png', 'Elige "Abrir en el navegador"', 'Menú con la opción Abrir en el navegador resaltada'],
              ].map(([src, text, alt], i) => (
                <li key={src} className="flex flex-col gap-3">
                  <img src={src} alt={alt} loading="lazy" className="w-full aspect-[8/5] object-cover object-top rounded-2xl subtle-border" />
                  <div className="flex items-start gap-2 min-h-10">
                    <span className="w-7 h-7 rounded-full bg-amarillo text-on-amarillo text-xs font-extrabold flex items-center justify-center shrink-0">{i + 1}</span>
                    <span className="text-sm font-bold leading-snug pt-1">{text}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-amarillo text-on-amarillo text-xs font-extrabold flex items-center justify-center shrink-0">3</span>
              <span className="text-sm font-bold leading-snug">Toca <strong className="text-white">"Unirme al canal"</strong> y listo.</span>
            </div>
          </div>
        </div>
      </section>

      <ContactoWhatsApp />
    </>
  )
}
