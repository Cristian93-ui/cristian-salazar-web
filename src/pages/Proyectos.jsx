import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, CabeceraPagina } from '../components/ui'
import { proyectos } from '../data/sitio'

export default function ProyectosPage() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? proyectos : proyectos.filter(p => p.mundo === filtro)

  return (
    <main>
      <CabeceraPagina n="05" rotulo="Proyectos" titulo={<>Trabajo <span className="serif font-normal text-rec">real</span>, en el aire.</>}
        bajada="Audio, plugins, sitios y podcasts. Algunos son públicos; otros todavía están en privado." />

      <section className="contenedor pb-24">
        <div className="flex gap-2 mb-10">
          {['Todos', 'Audio', 'Web', 'Estudio'].map(n => (
            <button key={n} onClick={() => setFiltro(n)} className="chip transition-colors"
              style={filtro === n ? { background: '#EEEBE5', color: '#0C0C0D', borderColor: '#EEEBE5' } : undefined}>{n}</button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
          {lista.map((p, i) => {
            const externo = p.url?.startsWith('http')
            const tarjeta = (
              <>
                <div className="overflow-hidden rounded-2xl border border-border-dim aspect-[16/10] bg-surface">
                  {p.img ? (
                    <img src={p.img} alt={p.titulo} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-6 md:p-8" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(255,77,46,0.10), transparent 55%)' }}>
                      <span className="font-mono text-[11px] text-text-muted">{p.tipo.toUpperCase()}</span>
                      <span className="font-display font-bold tracking-tight text-[clamp(40px,6vw,84px)] leading-none text-text-primary/90">{p.titulo}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 mt-5">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h2 className="titulo-s">{p.titulo}</h2>
                      <span className="font-mono text-[11px] text-text-faint">{p.anio}</span>
                    </div>
                    <p className="text-text-muted leading-relaxed mt-2 max-w-md">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-4">{p.tags.map(t => <span key={t} className="chip !text-xs">{t}</span>)}</div>
                  </div>
                  {p.url && <ArrowUpRight className="text-text-muted group-hover:text-rec transition-colors shrink-0 mt-1" size={24} strokeWidth={1.5} />}
                </div>
              </>
            )
            return (
              <Reveal key={p.titulo} delay={(i % 2) * 0.08}>
                {!p.url ? <div>{tarjeta}</div>
                  : externo ? <a href={p.url} target="_blank" rel="noreferrer" className="group block">{tarjeta}</a>
                  : <Link to={p.url} className="group block">{tarjeta}</Link>}
              </Reveal>
            )
          })}
        </div>
      </section>
    </main>
  )
}
