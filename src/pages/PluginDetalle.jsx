import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check, Download, Lightbulb } from 'lucide-react'
import { Reveal, Rotulo } from '../components/ui'
import Captura from '../components/Captura'
import TarjetaPlugin from '../components/TarjetaPlugin'
import { todos, porSlug, total } from '../data/plugins'

const ficha = [['Formatos', 'AU y VST3'], ['Sistemas', 'macOS 11 o posterior (Apple Silicon e Intel) · Windows 10 y 11 de 64 bits'], ['Licencia', 'Incluido en AVC Suite'], ['Idioma', 'Español']]

export default function PluginDetalle() {
  const { slug } = useParams()
  const p = porSlug(slug)
  if (!p) return <Navigate to="/plugins" replace />
  const i = todos.indexOf(p)
  const sig = todos[(i + 1) % total]
  const relacionados = todos.filter(q => q.categoria === p.categoria && q.id !== p.id).slice(0, 3)

  return (
    <main key={p.id}>
      {/* Portada del plugin */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[720px] pointer-events-none" style={{ background: `radial-gradient(ellipse 70% 60% at 50% 0%, ${p.color}24, transparent 70%)` }} />
        <div className="contenedor relative pt-28 md:pt-36 text-center">
          <Reveal><Link to="/plugins" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary"><ArrowLeft size={14} /> Todos los plugins</Link></Reveal>
          <Reveal delay={0.05} className="flex items-center justify-center gap-2 mt-8 font-mono text-[11px] tracking-[0.18em] uppercase text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />AVC · {p.categoria}
          </Reveal>
          <Reveal delay={0.08}><h1 className="titulo-l mt-5">{p.nombre}</h1></Reveal>
          <Reveal delay={0.12}><p className="serif text-[clamp(24px,3vw,40px)] leading-tight mt-5" style={{ color: p.color }}>{p.lema}</p></Reveal>
          <Reveal delay={0.16}><p className="text-text-muted text-lg leading-relaxed mt-6 max-w-2xl mx-auto">{p.intro}</p></Reveal>
          <Reveal delay={0.2} className="flex flex-wrap justify-center gap-3 mt-9">
            <Link to="/beta" className="btn-rec">Probar gratis 30 días <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal delay={0.25} className="mt-14 md:mt-20 max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-border-base aspect-[16/10]" style={{ boxShadow: `0 60px 140px -40px ${p.color}66, 0 40px 100px -20px rgba(0,0,0,.9)` }}>
              <Captura p={p} eager />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Qué hace */}
      <section className="contenedor py-24 md:py-32">
        <Reveal><Rotulo n="01">Qué hace</Rotulo></Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-dim border border-border-dim rounded-2xl overflow-hidden mt-10">
          {p.puntos.map(([t, d], k) => (
            <Reveal key={t} delay={(k % 3) * 0.05} className="bg-bg p-7 md:p-9 hover:bg-surface transition-colors">
              <span className="font-mono text-xs" style={{ color: p.color }}>{String(k + 1).padStart(2, '0')}</span>
              <h2 className="font-display font-bold text-2xl tracking-tight mt-4">{t}</h2>
              <p className="text-text-muted leading-relaxed mt-3">{d}</p>
            </Reveal>
          ))}
          {Array.from({ length: Math.max((3 - (p.puntos.length % 3)) % 3, p.puntos.length % 2) }).map((_, k) => (
            <div key={k} className={`hidden bg-bg ${k < p.puntos.length % 2 ? 'md:block' : ''} ${k < (3 - (p.puntos.length % 3)) % 3 ? 'lg:block' : 'lg:hidden'}`} />
          ))}
        </div>
      </section>

      {/* Guía rápida */}
      {p.guia && (
        <section className="border-t border-border-dim">
          <div className="contenedor py-20 md:py-28 grid lg:grid-cols-2 gap-14">
            <Reveal>
              <Rotulo n="02">Guía rápida</Rotulo>
              <ol className="mt-8 flex flex-col">
                {p.guia.pasos.map((t, k) => (
                  <li key={k} className="grid grid-cols-[44px_1fr] gap-3 py-4 border-t border-border-dim last:border-b">
                    <span className="font-mono text-sm pt-0.5" style={{ color: p.color }}>{String(k + 1).padStart(2, '0')}</span>
                    <span className="text-text-primary leading-relaxed">{t}</span>
                  </li>
                ))}
              </ol>
              <div className="flex gap-3 mt-8 p-5 rounded-xl border border-border-dim bg-surface/40">
                <Lightbulb size={18} className="shrink-0 mt-0.5" style={{ color: p.color }} />
                <p className="text-text-muted leading-relaxed">{p.guia.consejo}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Rotulo n="03">Controles principales</Rotulo>
              <dl className="mt-8">
                {p.guia.controles.map(([k, v]) => (
                  <div key={k} className="grid sm:grid-cols-[170px_1fr] gap-1 sm:gap-4 py-4 border-t border-border-dim last:border-b">
                    <dt className="font-display font-bold tracking-tight">{k}</dt>
                    <dd className="text-text-muted leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
              <a href="/guia-plugins-avc.pdf" className="btn-ghost text-sm mt-8 inline-flex items-center gap-2"><Download size={14} /> Guía de los {total} plugins en PDF</a>
            </Reveal>
          </div>
        </section>
      )}

      {/* Para qué y ficha */}
      <section className="border-y border-border-dim bg-surface/40">
        <div className="contenedor py-20 md:py-28 grid lg:grid-cols-2 gap-14">
          <Reveal>
            <Rotulo n={p.guia ? '04' : '02'}>Úsalo en</Rotulo>
            <ul className="mt-8 flex flex-col">
              {p.usos.map(u => (
                <li key={u} className="flex items-center gap-4 py-4 border-t border-border-dim last:border-b font-display font-bold text-2xl md:text-3xl tracking-tight">
                  <Check size={20} style={{ color: p.color }} strokeWidth={2.5} />{u}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <Rotulo n={p.guia ? '05' : '03'}>Ficha</Rotulo>
            <dl className="mt-8">
              {ficha.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-4 border-t border-border-dim last:border-b">
                  <dt className="font-mono text-xs text-text-muted uppercase tracking-wider pt-0.5">{k}</dt>
                  <dd className="text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Relacionados */}
      <section className="contenedor py-20 md:py-28">
        <Reveal className="flex items-end justify-between gap-4 mb-8">
          <Rotulo n={p.guia ? '06' : '04'}>Más de {p.categoria.toLowerCase()}</Rotulo>
          <Link to={`/plugins/${sig.slug}`} className="btn-ghost text-sm">Siguiente: {sig.nombre} →</Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {relacionados.map((q, k) => <Reveal key={q.id} delay={k * 0.05}><TarjetaPlugin p={q} /></Reveal>)}
        </div>
      </section>
    </main>
  )
}
