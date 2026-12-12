import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/plugins',  label: 'Plugins AVC' },
  { to: '/audio',    label: 'Audio' },
  { to: '/digital',  label: 'Web & IA' },
  { to: '/estudio',  label: 'Estudio' },
  { to: '/proyectos',label: 'Proyectos' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(7,9,14,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '0.5px solid #1E2730' : '0.5px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
            style={{ background: 'rgba(79,216,232,0.1)', border: '1px solid rgba(79,216,232,0.35)', color: '#4FD8E8' }}
          >
            CS
          </div>
          <span className="font-mono text-sm font-medium text-text-muted group-hover:text-text-primary transition-colors hidden sm:block">
            Cristian Salazar
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav-link ${pathname.startsWith(l.to) ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/beta" className="btn-primary text-sm py-2.5 px-5">
            Beta gratis
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden p-2 rounded-lg text-text-muted hover:text-text-primary transition-colors"
          aria-label="Menú"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: 'rgba(7,9,14,0.97)', borderColor: '#1E2730' }}
        >
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`nav-link py-3 ${pathname.startsWith(l.to) ? 'active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t mt-2" style={{ borderColor: '#1E2730' }}>
              <Link to="/beta" className="btn-primary w-full justify-center">
                Probar la beta gratis
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
