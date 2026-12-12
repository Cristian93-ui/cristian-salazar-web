import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal, Rotulo } from '../components/ui'
import TarjetaPlugin from '../components/TarjetaPlugin'
import Carrusel from '../components/Carrusel'
import { categorias, todos, total } from '../data/plugins'

const formatos = [['AU · VST3', 'Logic Pro, REAPER, Ableton Live, Cubase, Studio One y más'], ['Mac y Windows', 'Apple Silicon, Intel y Windows de 64 bits'], ['Una sola interfaz', 'Aprendes uno y ya sabes usar los demás']]

export default function Plugins() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? todos : todos.filter(p => p.categoria === filtro)

  return (
    <main>
      <section className="contenedor pt-32 md:pt-40 pb-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
        <div>
          <Reveal><Rotulo n="AVC">Audiovisual Code · AVC Suite</Rotulo></Reveal>
          <Reveal delay={0.05}><h1 className="titulo-l mt-6">{total} plugins para <span className="serif font-normal text-cyan-accent">limpiar,</span> mezclar y terminar.</h1></Reveal>
          <Reveal delay={0.1}>
            <p className="text-text-muted text-lg leading-relaxed mt-7 max-w-lg">
              Restauración, dinámica, espacio, medición y master en una sola suite, con la misma interfaz en todos.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap gap-3 mt-9">
            <Link to="/beta" className="btn-rec">Probar gratis 30 días <ArrowRight size={16} /></Link>
            <a href="#catalogo" className="btn-secondary">Ver el catálogo</a>
          </Reveal>
        </div>
        <Reveal delay={0.1}><Carrusel /></Reveal>
      </section>

      <section className="contenedor grid md:grid-cols-3 border-y border-border-dim">
        {formatos.map(([f, d], i) => (
          <Reveal key={f} delay={i * 0.05} className={`py-7 ${i ? 'md:pl-8 md:border-l border-t md:border-t-0 border-border-dim' : ''}`}>
            <div className="font-mono text-sm text-cyan-accent">{f}</div>
            <div className="text-text-muted text-sm mt-2">{d}</div>
          </Reveal>
        ))}
      </section>

      <section id="catalogo" className="contenedor py-16 md:py-24 scroll-mt-20">
        <div className="sticky top-16 md:top-[72px] z-20 -mx-5 px-5 md:mx-0 md:px-0 py-4 bg-bg/90 backdrop-blur-xl flex gap-2 overflow-x-auto">
          {[['Todos', total, '#EEEBE5'], ...categorias.map(c => [c.nombre, c.plugins.length, c.color])].map(([n, k, color]) => (
            <button key={n} onClick={() => setFiltro(n)} className="chip shrink-0 transition-colors"
              style={filtro === n ? { background: '#EEEBE5', color: '#0C0C0D', borderColor: '#EEEBE5' } : undefined}>
              {n !== 'Todos' && <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />}{n}
              <span className="font-mono text-[10px] opacity-60">{k}</span>
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-8">
          {lista.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 0.05}><TarjetaPlugin p={p} /></Reveal>)}
        </div>
      </section>

      <section className="contenedor pb-24">
        <Reveal className="panel p-8 md:p-14 flex flex-wrap items-center justify-between gap-8" style={{ background: 'radial-gradient(circle at 85% 0%, rgba(79,216,232,0.12), transparent 55%), #141416' }}>
          <div>
            <h2 className="titulo-m">Los {total}, gratis por 30 días.</h2>
            <p className="text-text-muted mt-4 max-w-md">Pruébalos en tus sesiones reales y cuéntanos qué te parecen.</p>
          </div>
          <Link to="/beta" className="btn-rec">Entrar a la beta <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </main>
  )
}
