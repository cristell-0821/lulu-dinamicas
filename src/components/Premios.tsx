import Icon from './Icon'

const secundarios = [
  { img: 'premio_laptop_hp_victus', alt: 'Laptop gamer HP Victus', badge: '1 unidad', title: 'Laptop gamer HP Victus', ring: 'ring-fondo-lila/25', badgeCls: 'bg-web-surface text-amarillo subtle-border' },
  { img: 'premio_scooters_xiaomi_6', alt: '2 scooters eléctricos Xiaomi 6', badge: '2 unidades', title: 'Scooters eléctricos Xiaomi 6', ring: 'ring-turquesa/40', badgeCls: 'bg-turquesa text-on-turquesa' },
  { img: 'premio_s_500_en_efectivo', alt: '5 ganadores de S/500', badge: '5 ganadores', title: 'S/500 en efectivo', ring: 'ring-morado/60', badgeCls: 'bg-morado text-white' },
]

export default function Premios() {
  return (
    <section id="premios" className="max-w-6xl w-full mx-auto px-5 md:px-8 pt-6 flex flex-col gap-6 scroll-mt-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-fondo-lila/15 pb-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-extrabold text-amarillo uppercase tracking-widest">9 ganadores confirmados</span>
          <h2 className="font-impact uppercase text-3xl md:text-4xl tracking-wide">Premios de esta edición</h2>
        </div>
        <a href="#como-participar" className="min-h-11 px-6 rounded-full bg-web-surface text-amarillo subtle-border font-extrabold inline-flex items-center gap-2 hover:bg-morado transition-colors self-start">
          Participar por S/2 <Icon name="arrow_forward" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <article className="lg:col-span-5 spotlight rounded-full p-6 flex flex-col items-center text-center gap-3">
          <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-amarillo/40">
            <img src="/img/premio_iphone_17.png" alt="iPhone 17" className="w-full h-full object-cover" />
          </div>
          <span className="px-3 py-1 rounded-full bg-amarillo text-on-amarillo text-xs font-extrabold">1 UNIDAD • PREMIO MAYOR</span>
          <h3 className="font-display text-2xl font-extrabold">iPhone 17</h3>
        </article>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
          {secundarios.map((p) => (
            <article key={p.img} className="flex flex-col items-center text-center gap-3">
              <div className={`w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden ring-2 ${p.ring}`}>
                <img src={`/img/${p.img}.jpeg`} alt={p.alt} className="w-full h-full object-cover" />
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-extrabold ${p.badgeCls}`}>{p.badge}</span>
              <h3 className="font-display text-lg font-bold text-balance">{p.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
