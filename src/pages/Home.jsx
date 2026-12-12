import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, Rotulo, FormaDeOnda, FilaIndice } from '../components/ui'
import Carrusel from '../components/Carrusel'
import TarjetaPlugin from '../components/TarjetaPlugin'
import { mundos, plataformas, proyectos } from '../data/sitio'
import { categorias, todos, total } from '../data/plugins'

const destacados = ['calma', 'eq', 'reverb', 'loudness', 'clasico', 'hueco'].map(s => todos.find(p => p.slug === s))
const servicios = mundos.filter(m => m.ruta !== '/plugins')

export default function Home() {
  const sitios = proyectos.filter(p => p.img)
  return (
    <main>
      {/* ── PORTADA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-60 right-[-10%] w-[900px] h-[900px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(79,216,232,0.10), transparent 62%)' }} />
        <div className="absolute top-40 left-[-15%] w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(155,123,255,0.07), transparent 62%)' }} />
        <div className="contenedor relative pt-32 md:pt-40 pb-16 md:pb-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          <div>
            <Reveal className="flex items-center gap-3 rotulo"><span className="punto-rec animate-blink" /><span className="text-text-primary">Beta abierta</span><span>AVC Suite · Audiovisual Code</span></Reveal>
            <Reveal delay={0.05}>
              <h1 className="titulo-l mt-7" style={{ fontSize: 'clamp(48px, 6.6vw, 104px)' }}>
                Plugins de audio <span className="serif font-normal text-cyan-accent">hechos</span> en cabina.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-text-muted text-lg md:text-xl leading-relaxed mt-7 max-w-lg">
                {total} herramientas para limpiar, mezclar y entregar, creadas por un ingeniero con 13 años en doblaje y post.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-wrap gap-3 mt-9">
              <Link to="/beta" className="btn-rec">Probar gratis 30 días <ArrowRight size={16} /></Link>
              <Link to="/plugins" className="btn-secondary">Ver los {total} plugins</Link>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-wrap gap-x-6 gap-y-2 mt-10 font-mono text-[11px] text-text-muted">
              <span>AU · VST3</span><span>Mac y Windows</span><span>Sin tarjeta</span>
            </Reveal>
          </div>
          <Reveal delay={0.1}><Carrusel /></Reveal>
        </div>
        <FormaDeOnda alto={90} />
      </section>

      {/* ── CATEGORÍAS ── */}
      <section className="border-y border-border-dim">
        <div className="contenedor grid grid-cols-2 md:grid-cols-5">
          {categorias.map((c, i) => (
            <Reveal key={c.nombre} delay={i * 0.04} className={`py-7 md:py-9 md:px-6 ${i ? 'md:border-l border-border-dim' : 'md:pl-0'}`}>
              <div className="font-display font-bold text-5xl tracking-tight" style={{ color: c.color }}>{String(c.plugins.length).padStart(2, '0')}</div>
              <div className="text-sm text-text-primary mt-2">{c.nombre}</div>
              <div className="text-xs text-text-muted mt-1 leading-relaxed">{c.plugins.slice(0, 3).map(p => p.nombre).join(' · ')}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── DESTACADOS ── */}
      <section className="contenedor py-24 md:py-32">
        <Reveal className="flex items-end justify-between gap-6 mb-10">
          <div>
            <Rotulo n="01">Destacados</Rotulo>
            <h2 className="titulo-m mt-5">Empieza por estos.</h2>
          </div>
          <Link to="/plugins" className="btn-ghost text-sm hidden sm:inline-flex">Ver los {total} →</Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {destacados.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 0.06}><TarjetaPlugin p={p} /></Reveal>)}
        </div>
      </section>

      {/* ── CINTA DE NOMBRES ── */}
      <div className="border-y border-border-dim py-6 overflow-hidden" aria-hidden>
        <div className="flex animate-marquee w-max">
          {[0, 1].map(k => (
            <div key={k} className="flex shrink-0">
              {todos.map(p => (
                <span key={p.id + k} className="font-display font-bold text-3xl md:text-4xl tracking-tight px-6 flex items-center gap-6" style={{ color: 'transparent', WebkitTextStroke: '1px #4A4844' }}>
                  {p.nombre}<span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── BETA ── */}
      <section className="contenedor py-24 md:py-32">
        <Reveal className="panel p-8 md:p-16 grid lg:grid-cols-[1fr_1fr] gap-12 items-center overflow-hidden relative" >
          <div className="absolute -right-32 -top-32 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,77,46,0.16), transparent 65%)' }} />
          <div className="relative">
            <Rotulo n="02">Beta de 30 días</Rotulo>
            <h2 className="titulo-m mt-5">Toda la suite, en tus sesiones reales.</h2>
            <Link to="/beta" className="btn-rec mt-9">Quiero entrar <ArrowRight size={16} /></Link>
          </div>
          <ol className="relative flex flex-col">
            {[['Te registras', 'Un minuto, con el DAW que usas.'], ['Recibes tu código', 'Con el instalador para Mac o Windows.'], ['Nos cuentas', 'Un cuestionario breve cada semana.']].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[44px_1fr] gap-4 py-5 border-t border-border-dim last:border-b">
                <span className="font-mono text-sm text-rec">0{i + 1}</span>
                <div><div className="font-display font-bold text-xl tracking-tight">{t}</div><div className="text-text-muted text-sm mt-1">{d}</div></div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ── SERVICIOS ── */}
      <section className="contenedor pb-24 md:pb-32">
        <Reveal className="mb-8"><Rotulo n="03">Servicios de Cristian Salazar</Rotulo></Reveal>
        <Reveal>{servicios.map((m, i) => <FilaIndice key={m.ruta} {...m} n={`0${i + 1}`} to={m.ruta} />)}</Reveal>
        <Reveal delay={0.05}>
          <p className="font-display font-bold titulo-s mt-14 leading-[1.15] text-text-muted">
            Proyectos para{' '}
            {plataformas.map((p, i) => <span key={p}><span className="text-text-primary">{p}</span>{i < plataformas.length - 1 ? ', ' : '.'}</span>)}
          </p>
        </Reveal>
      </section>

      {/* ── SITIOS ── */}
      <section className="contenedor pb-24 md:pb-32">
        <Reveal className="flex items-end justify-between gap-6 mb-10">
          <Rotulo n="04">Trabajo reciente</Rotulo>
          <Link to="/proyectos" className="btn-ghost text-sm">Ver todos →</Link>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {sitios.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 0.08}>
              <a href={p.url} target="_blank" rel="noreferrer" className="group block">
                <div className="overflow-hidden rounded-2xl border border-border-dim aspect-[16/10]">
                  <img src={p.img} alt={p.titulo} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-start justify-between gap-4 mt-5">
                  <div><h3 className="titulo-s">{p.titulo}</h3><p className="text-text-muted text-sm mt-1.5">{p.tipo} · {p.anio}</p></div>
                  <ArrowUpRight className="text-text-muted group-hover:text-rec transition-colors shrink-0 mt-1" size={24} strokeWidth={1.5} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
