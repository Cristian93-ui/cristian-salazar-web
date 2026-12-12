import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Timecode } from './ui'

const links = [
  { to: '/audio', label: 'Audio' },
  { to: '/plugins', label: 'Plugins' },
  { to: '/digital', label: 'Web e IA' },
  { to: '/estudio', label: 'Estudio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [scroll, setScroll] = useState(false)
  useEffect(() => {
    const f = () => setScroll(window.scrollY > 20)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = abierto ? 'hidden' : '' }, [abierto])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scroll || abierto ? 'bg-bg/85 backdrop-blur-xl border-b border-border-dim' : 'border-b border-transparent'}`}>
      <div className="contenedor h-16 md:h-[72px] flex items-center justify-between gap-6">
        <Link to="/" onClick={() => setAbierto(false)} className="flex items-center gap-3 shrink-0" aria-label="Inicio">
          <span className="punto-rec animate-blink" />
          <span className="font-display font-bold text-[19px] tracking-tight">Cristian Salazar</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <NavLink key={l.to} to={l.to}
              className={({ isActive }) => `text-[14px] transition-colors ${isActive ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <Timecode className="text-[12px] text-text-faint" />
          <Link to="/beta" className="btn-rec !py-2.5 !px-4 !text-[14px]">Beta AVC gratis</Link>
        </div>

        <button onClick={() => setAbierto(v => !v)} className="lg:hidden w-10 h-10 -mr-2 flex flex-col items-center justify-center gap-[6px]" aria-label="Menú">
          <span className={`h-[1.5px] w-6 bg-text-primary transition-transform ${abierto ? 'translate-y-[3.75px] rotate-45' : ''}`} />
          <span className={`h-[1.5px] w-6 bg-text-primary transition-transform ${abierto ? '-translate-y-[3.75px] -rotate-45' : ''}`} />
        </button>
      </div>

      {abierto && (
        <div className="lg:hidden h-[calc(100dvh-64px)] contenedor flex flex-col justify-between pb-10 pt-6">
          <nav className="flex flex-col">
            {links.map((l, i) => (
              <NavLink key={l.to} to={l.to} onClick={() => setAbierto(false)} className="flex items-baseline gap-4 py-3 border-b border-border-dim">
                <span className="font-mono text-xs text-text-faint">0{i + 1}</span>
                <span className="font-display font-bold text-4xl tracking-tight">{l.label}</span>
              </NavLink>
            ))}
          </nav>
          <Link to="/beta" onClick={() => setAbierto(false)} className="btn-rec justify-center">Probar AVC Suite gratis 30 días</Link>
        </div>
      )}
    </header>
  )
}
