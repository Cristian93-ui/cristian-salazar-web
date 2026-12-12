import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categorias, total } from '../data/plugins'
import calmaImg from '../assets/plugins/calma.jpg'

const display = { fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif" }

export default function Plugins() {
  return (
    <main className="pt-[68px]">
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div>
          <p className="section-label mb-3">Audiovisual Code</p>
          <h1 className="text-white" style={{ ...display, fontSize: 'clamp(48px,6.5vw,88px)', lineHeight: 0.92 }}>
            AVC Suite<br /><span style={{ color: '#4FD8E8' }}>{total} plugins de audio</span>
          </h1>
          <p className="text-text-muted text-lg leading-relaxed mt-5 max-w-xl">
            Cada plugin se llama por lo que hace. En tu DAW los encuentras bajo <span className="text-text-primary">Audiovisual Code</span>,
            todos empiezan con <span className="font-mono text-text-primary">AVC</span>.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/beta" className="btn-primary">Probar gratis 30 días <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-10 max-w-md">
            {[['AU', 'Logic, GarageBand'], ['VST3', 'REAPER, Ableton, Cubase, Studio One'], ['AAX', 'Pro Tools · pronto']].map(([f, d]) => (
              <div key={f} className="panel p-3">
                <div className="font-mono text-sm" style={{ color: f === 'AAX' ? '#8693A1' : '#4FD8E8' }}>{f}</div>
                <div className="text-text-muted text-xs mt-1 leading-snug">{d}</div>
              </div>
            ))}
          </div>
        </div>
        <img src={calmaImg} alt="AVC Reducción de ruido" className="rounded-xl w-full" style={{ border: '1px solid #26303F', boxShadow: '0 30px 80px rgba(0,0,0,0.6)' }} />
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 flex flex-col gap-12">
        {categorias.map(c => (
          <div key={c.nombre}>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
              <h2 className="text-white" style={{ ...display, fontSize: 30 }}>{c.nombre}</h2>
              <span className="font-mono text-xs text-text-muted">{c.plugins.length}</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {c.plugins.map(p => (
                <div key={p.id} className="panel p-5">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-text-muted">AVC</div>
                  <div className="text-lg font-semibold mt-0.5" style={{ color: c.color }}>{p.nombre}</div>
                  <p className="text-text-muted text-sm mt-2 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="text-text-muted text-sm">
          Mac con macOS 11 o posterior (Apple Silicon e Intel). Las herramientas para doblaje se anuncian aparte.
        </p>
      </section>
    </main>
  )
}
