import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal, Rotulo } from '../components/ui'
import { categorias, total } from '../data/plugins'
import calmaImg from '../assets/plugins/calma.jpg'
import eqImg from '../assets/plugins/eq.jpg'
import huecoImg from '../assets/plugins/hueco.jpg'

const formatos = [['AU', 'Logic Pro, GarageBand, Final Cut'], ['VST3', 'REAPER, Ableton, Cubase, Studio One'], ['AAX', 'Pro Tools · en cuanto tengamos la firma de Avid']]

export default function Plugins() {
  const [filtro, setFiltro] = useState('Todos')
  const visibles = filtro === 'Todos' ? categorias : categorias.filter(c => c.nombre === filtro)

  return (
    <main>
      <section className="contenedor pt-36 md:pt-44 pb-16 grid lg:grid-cols-[1fr_0.9fr] gap-14 items-end">
        <div>
          <Reveal><Rotulo n="02">Audiovisual Code · AVC Suite</Rotulo></Reveal>
          <Reveal delay={0.05}><h1 className="titulo-l mt-6">{total} plugins con <span className="serif font-normal text-cyan-accent">nombres</span> que se entienden.</h1></Reveal>
          <Reveal delay={0.1}>
            <p className="text-text-muted text-lg md:text-xl leading-relaxed mt-8 max-w-xl">
              En tu DAW los encuentras bajo <span className="text-text-primary">Audiovisual Code</span> y todos empiezan con <span className="font-mono text-text-primary">AVC</span>.
              Si buscas quitar ruido, se llama Reducción de ruido. Así de simple.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap gap-3 mt-10">
            <Link to="/beta" className="btn-rec">Probar gratis 30 días <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative h-[300px] sm:h-[400px]">
          <img src={eqImg} alt="AVC EQ" className="marco-captura absolute top-0 right-0 w-[80%]" />
          <img src={calmaImg} alt="AVC Reducción de ruido" className="marco-captura absolute bottom-0 left-0 w-[72%]" />
        </Reveal>
      </section>

      <section className="contenedor grid md:grid-cols-3 border-y border-border-dim">
        {formatos.map(([f, d], i) => (
          <Reveal key={f} delay={i * 0.05} className={`py-8 ${i ? 'md:pl-8 md:border-l border-t md:border-t-0 border-border-dim' : ''}`}>
            <div className={`font-mono text-sm ${f === 'AAX' ? 'text-text-faint' : 'text-cyan-accent'}`}>{f}</div>
            <div className="text-text-muted text-sm mt-2">{d}</div>
          </Reveal>
        ))}
      </section>

      <section className="contenedor py-20 md:py-28">
        <div className="sticky top-16 md:top-[72px] z-20 -mx-5 px-5 md:mx-0 md:px-0 py-4 bg-bg/90 backdrop-blur-xl flex gap-2 overflow-x-auto">
          {['Todos', ...categorias.map(c => c.nombre)].map(n => (
            <button key={n} onClick={() => setFiltro(n)} className="chip shrink-0 transition-colors"
              style={filtro === n ? { background: '#EEEBE5', color: '#0C0C0D', borderColor: '#EEEBE5' } : undefined}>{n}</button>
          ))}
        </div>

        <div className="flex flex-col gap-20 mt-10">
          {visibles.map(c => (
            <div key={c.nombre}>
              <Reveal className="flex items-baseline justify-between gap-4 pb-5 border-b border-border-dim">
                <h2 className="titulo-s flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />{c.nombre}</h2>
                <span className="font-mono text-xs text-text-muted">{String(c.plugins.length).padStart(2, '0')}</span>
              </Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3">
                {c.plugins.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 0.04} className="py-7 pr-8 border-b border-border-dim">
                    <div className="font-mono text-[10px] tracking-[0.2em] text-text-faint">AVC</div>
                    <div className="font-display font-bold text-2xl tracking-tight mt-1">{p.nombre}</div>
                    <p className="text-text-muted text-sm leading-relaxed mt-3">{p.desc}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contenedor pb-24 grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <Reveal>
          <img src={huecoImg} alt="AVC Ducking" loading="lazy" className="marco-captura w-full" />
        </Reveal>
        <Reveal delay={0.08} className="md:max-w-sm">
          <h2 className="titulo-m">Pruébala en tus sesiones reales.</h2>
          <p className="text-text-muted leading-relaxed mt-5">Mac con macOS 11 o posterior, Apple Silicon e Intel. Te aprobamos, te llega tu código y nos cuentas cada semana qué te pareció.</p>
          <Link to="/beta" className="btn-rec mt-8">Entrar a la beta <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </main>
  )
}
