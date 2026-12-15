import { WHATSAPP_CHANNEL } from '../config'

const WA_PATH =
  'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.1c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.17.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.35-5.16-4.55-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z'

const imgCls = 'w-full max-w-sm aspect-[8/5] object-cover rounded-3xl ring-2 ring-fondo-lila/25 shadow-[0_20px_50px_rgba(12,0,20,.45)]'

const pasos = [
  {
    cls: 'bg-amarillo text-on-amarillo glow-yellow',
    titulo: 'Toca "Unirme al canal"',
    texto: <>Aquí mismo, en el botón verde. Si se abre WhatsApp, ¡ya estás dentro!</>,
    visual: (
      <div className={`${imgCls} spotlight bg-web-surface/60 flex items-center justify-center`}>
        <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer"
          className="glow-whatsapp min-h-12 px-6 rounded-full bg-[#25D366] text-[#052e16] font-extrabold inline-flex items-center gap-2 transition-transform active:scale-95">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
          Unirme al canal
        </a>
      </div>
    ),
  },
  {
    cls: 'bg-morado text-white glow-purple',
    titulo: '¿Se abrió en TikTok? Toca los 3 puntitos',
    texto: <>Si no te deja entrar, toca los <strong className="text-amarillo">tres puntitos</strong> arriba a la derecha.</>,
    visual: <img src="/img/paso-navegador-1.png" alt="Canal con el menú de tres puntos resaltado" loading="lazy" className={imgCls} />,
  },
  {
    cls: 'bg-turquesa text-on-turquesa glow-teal',
    titulo: 'Elige "Abrir en el navegador"',
    texto: <>Se abrirá en tu navegador y ahí toca <strong className="text-amarillo">"Unirme al canal"</strong>.</>,
    visual: <img src="/img/paso-navegador-2.png" alt="Menú con la opción Abrir en el navegador resaltada" loading="lazy" className={imgCls} />,
  },
]

export default function PasosCanal() {
  return (
    <section id="como-entrar" className="w-full max-w-6xl flex flex-col items-center gap-10 scroll-mt-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-xs font-extrabold text-turquesa uppercase tracking-widest">Paso a paso</span>
        <h2 className="font-impact uppercase text-4xl md:text-6xl tracking-wide">¿Cómo entro al canal?</h2>
        <p className="font-bold text-text-light-muted">Solo toma 1 minuto.</p>
      </div>

      <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full">
        <div className="hidden md:block absolute top-6 left-[17%] right-[17%] h-0.5 bg-gradient-to-r from-amarillo via-morado to-turquesa opacity-60" aria-hidden="true" />
        {pasos.map((p, i) => (
          <li key={p.titulo} className="relative flex flex-col items-center text-center gap-4">
            <span className={`w-12 h-12 rounded-full font-display text-2xl font-extrabold flex items-center justify-center ${p.cls}`}>{i + 1}</span>
            {p.visual}
            <div className="flex flex-col gap-1 max-w-xs">
              <h3 className="font-display text-xl font-extrabold text-balance">{p.titulo}</h3>
              <p className="text-sm md:text-base font-semibold text-text-light-muted text-pretty">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
