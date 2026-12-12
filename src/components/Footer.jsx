import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ borderTop: '0.5px solid #1E2730', background: '#05070B' }}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
                style={{ background: 'rgba(79,216,232,0.1)', border: '1px solid rgba(79,216,232,0.35)', color: '#4FD8E8' }}
              >
                CS
              </div>
              <span className="font-mono text-sm text-text-muted">
                Cristian Salazar
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Ingeniero de audio y fundador de Audiovisual Code.
            </p>
            <p className="text-text-faint text-xs mt-4 font-mono">CDMX · 100% remoto</p>
          </div>

          {/* Links */}
          <div>
            <p className="section-label mb-4">Servicios</p>
            <div className="flex flex-col gap-2">
              {[
                { to: '/plugins', label: 'Plugins AVC' },
                { to: '/beta',    label: 'Beta gratis 30 días' },
                { to: '/audio',   label: 'Audio & Doblaje' },
                { to: '/digital', label: 'Web & Automatización' },
                { to: '/estudio', label: 'Estudio & Podcast' },
                { to: '/proyectos', label: 'Proyectos' },
              ].map(l => (
                <Link key={l.to} to={l.to} className="text-text-muted text-sm hover:text-text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <p className="section-label mb-4">Contacto</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/5215500000000"
                target="_blank"
                rel="noreferrer"
                className="text-text-muted text-sm hover:text-text-primary transition-colors flex items-center gap-2"
              >
                <span style={{ color: '#4FD8E8' }}>↗</span> WhatsApp
              </a>
              <a
                href="mailto:hola@cristiansalazar.com.mx"
                className="text-text-muted text-sm hover:text-text-primary transition-colors flex items-center gap-2"
              >
                <span style={{ color: '#4FD8E8' }}>↗</span> hola@cristiansalazar.com.mx
              </a>
            </div>
          </div>
        </div>

        <div className="divider mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-faint text-xs font-mono">
            © {new Date().getFullYear()} Cristian Salazar — Todos los derechos reservados
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacidad" className="text-text-faint text-xs hover:text-text-muted transition-colors">Privacidad</Link>
            <Link to="/terminos"   className="text-text-faint text-xs hover:text-text-muted transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
