import { SOCIALS } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-fondo-lila/15 bg-web-surface/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-3">
          <img src="/img/logo.png" alt="Lulu Dinámicas" className="w-28 h-auto" />
          <p className="text-xs font-semibold text-text-light-muted">© {new Date().getFullYear()} Lulu Dinámicas. Solo Perú • Mayores de 18 años.</p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amarillo">Síguenos</span>
          <ul className="flex gap-3">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                  className="w-12 h-12 rounded-full bg-web-surface subtle-border flex items-center justify-center text-white hover:bg-morado hover:text-amarillo transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} fillRule={s.evenodd ? 'evenodd' : 'nonzero'} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
