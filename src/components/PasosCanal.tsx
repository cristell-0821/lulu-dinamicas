const pasos = [
  {
    img: '/img/paso-tiktok-perfil.png',
    alt: 'Perfil de TikTok de Lulu Dinámicas con el link de WhatsApp resaltado',
    cls: 'bg-amarillo text-on-amarillo glow-yellow',
    titulo: 'Entra a nuestro TikTok',
    texto: <>Ve al perfil <strong className="text-amarillo">@luludinamicas</strong> y toca el link de WhatsApp de la descripción.</>,
  },
  {
    img: '/img/paso-navegador-1.png',
    alt: 'Canal con el menú de tres puntos resaltado',
    cls: 'bg-morado text-white glow-purple',
    titulo: 'Toca los tres puntitos',
    texto: <>Arriba a la derecha de la pantalla, toca los <strong className="text-amarillo">tres puntitos</strong>.</>,
  },
  {
    img: '/img/paso-navegador-2.png',
    alt: 'Menú con la opción Abrir en el navegador resaltada',
    cls: 'bg-turquesa text-on-turquesa glow-teal',
    titulo: 'Abre en el navegador',
    texto: <>Elige <strong className="text-amarillo">"Abrir en el navegador"</strong> y luego toca "Unirme al canal".</>,
  },
]

export default function PasosCanal() {
  return (
    <section id="como-entrar" className="w-full max-w-6xl flex flex-col items-center gap-10 scroll-mt-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-xs font-extrabold text-turquesa uppercase tracking-widest">Paso a paso</span>
        <h2 className="font-impact uppercase text-4xl md:text-6xl tracking-wide">¿Cómo entro al canal?</h2>
        <p className="font-bold text-text-light-muted">Solo toma 1 minuto. Hazlo desde TikTok.</p>
      </div>

      <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full">
        <div className="hidden md:block absolute top-6 left-[17%] right-[17%] h-0.5 bg-gradient-to-r from-amarillo via-morado to-turquesa opacity-60" aria-hidden="true" />
        {pasos.map((p, i) => (
          <li key={p.img} className="relative flex flex-col items-center text-center gap-4">
            <span className={`w-12 h-12 rounded-full font-display text-2xl font-extrabold flex items-center justify-center ${p.cls}`}>{i + 1}</span>
            <img src={p.img} alt={p.alt} loading="lazy"
              className="w-full max-w-sm aspect-[8/5] object-cover rounded-3xl ring-2 ring-fondo-lila/25 shadow-[0_20px_50px_rgba(12,0,20,.45)]" />
            <div className="flex flex-col gap-1 max-w-xs">
              <h3 className="font-display text-xl font-extrabold">{p.titulo}</h3>
              <p className="text-sm md:text-base font-semibold text-text-light-muted text-pretty">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
