import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, Rotulo, FormaDeOnda, FilaIndice } from '../components/ui'
import { mundos, plataformas, proyectos } from '../data/sitio'
import { categorias, todos, total } from '../data/plugins'
import calmaImg from '../assets/plugins/calma.jpg'
import eqImg from '../assets/plugins/eq.jpg'
import huecoImg from '../assets/plugins/hueco.jpg'

const regla = ['00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30']

export default function Home() {
  const destacados = proyectos.filter(p => p.img)
  return (
    <main>
      {/* ── PORTADA ── */}
      <section className="relative pt-32 md:pt-40 overflow-hidden">
        <div className="contenedor">
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 rotulo"><span className="punto-rec animate-blink" /><span className="text-text-primary">Rec</span><span>Ingeniero de audio · CDMX</span></div>
            <div className="rotulo hidden sm:block">13 años · Pro Tools Certified · Doblaje y post</div>
          </Reveal>

          <div className="grid lg:grid-cols-[1fr_auto] items-end gap-8 mt-10 md:mt-14">
            <Reveal delay={0.05}>
              <h1 className="titulo-xl">Cristian<br />Salazar</h1>
            </Reveal>
            <Reveal delay={0.15} className="lg:pb-4">
              <p className="serif text-[clamp(28px,3.2vw,46px)] leading-[1.02] text-text-muted max-w-[13ch]">
                Hago el sonido <span className="text-text-primary">y las herramientas</span> para hacerlo.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-12 md:mt-16">
          <FormaDeOnda alto={150} />
          <div className="contenedor flex justify-between mt-3 font-mono text-[10px] text-text-faint">
            {regla.map((t, i) => <span key={t} className={i % 2 ? 'hidden sm:inline' : ''}>{t}</span>)}
          </div>
        </Reveal>

        <div className="contenedor grid md:grid-cols-[1fr_1fr] gap-10 mt-14 md:mt-20 pb-24 md:pb-32">
          <Reveal>
            <p className="text-xl md:text-2xl leading-snug text-text-primary max-w-xl" style={{ letterSpacing: '-0.015em' }}>
              Llevo 13 años editando, mezclando y dirigiendo doblaje para las grandes plataformas.
              Ahora, con <span className="text-rec">Audiovisual Code</span>, hago los plugins que me hacían falta.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3 md:justify-end md:items-end">
            <Link to="/beta" className="btn-rec">Probar AVC Suite gratis <ArrowRight size={16} /></Link>
            <Link to="/audio" className="btn-secondary">Trabajar conmigo</Link>
          </Reveal>
        </div>
      </section>

      {/* ── ÍNDICE ── */}
      <section className="contenedor pb-28 md:pb-40">
        <Reveal className="flex items-end justify-between mb-8">
          <Rotulo n="Índice">Lo que hago</Rotulo>
        </Reveal>
        <Reveal>{mundos.map(m => <FilaIndice key={m.n} {...m} to={m.ruta} />)}</Reveal>
      </section>

      {/* ── AVC SUITE ── */}
      <section className="relative border-y border-border-dim overflow-hidden" style={{ background: 'linear-gradient(180deg,#0E1014 0%,#0C0C0D 100%)' }}>
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(79,216,232,0.08), transparent 65%)' }} />
        <div className="contenedor relative py-24 md:py-36 grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-center">
          <div>
            <Reveal><Rotulo n="AVC">Audiovisual Code</Rotulo></Reveal>
            <Reveal delay={0.05}>
              <h2 className="titulo-l mt-6">{total} plugins.<br /><span className="serif text-cyan-accent font-normal">Cada nombre dice</span><br />lo que hace.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-text-muted text-lg leading-relaxed mt-8 max-w-md">
                Reducción de ruido, EQ, compresores, reverbs, loudness y más, con la misma interfaz en todos.
                AU y VST3 para Mac. Pro Tools llega en cuanto tengamos la firma de Avid.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-col">
              {categorias.map(c => (
                <div key={c.nombre} className="grid grid-cols-[1fr_auto] md:grid-cols-[180px_1fr_auto] items-center gap-4 py-3 border-t border-border-dim last:border-b">
                  <span className="text-sm text-text-primary">{c.nombre}</span>
                  <span className="hidden md:block h-[3px] rounded-full bg-border-dim overflow-hidden">
                    <span className="block h-full rounded-full" style={{ width: `${(c.plugins.length / 11) * 100}%`, background: c.color }} />
                  </span>
                  <span className="font-mono text-xs text-text-muted">{String(c.plugins.length).padStart(2, '0')}</span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="flex flex-wrap gap-3 mt-10">
              <Link to="/beta" className="btn-primary">Quiero la beta de 30 días <ArrowRight size={16} /></Link>
              <Link to="/plugins" className="btn-ghost">Ver los {total} →</Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative h-[340px] sm:h-[460px] lg:h-[560px]">
            <img src={eqImg} alt="AVC EQ" loading="lazy" className="marco-captura absolute top-0 right-0 w-[78%]" />
            <img src={huecoImg} alt="AVC Ducking" loading="lazy" className="marco-captura absolute bottom-0 right-[8%] w-[62%] hidden sm:block" />
            <img src={calmaImg} alt="AVC Reducción de ruido" loading="lazy" className="marco-captura absolute top-[22%] left-0 w-[70%]" />
          </Reveal>
        </div>

        <div className="border-t border-border-dim py-6 overflow-hidden" aria-hidden>
          <div className="flex animate-marquee w-max">
            {[0, 1].map(k => (
              <div key={k} className="flex shrink-0">
                {todos.map(p => (
                  <span key={p.id + k} className="font-display font-bold text-3xl md:text-4xl tracking-tight px-6 text-transparent" style={{ WebkitTextStroke: '1px #3A3936' }}>
                    AVC {p.nombre}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CRÉDITOS ── */}
      <section className="contenedor py-28 md:py-40">
        <Reveal><Rotulo n="Créditos">He trabajado en proyectos para</Rotulo></Reveal>
        <Reveal delay={0.05}>
          <p className="font-display font-bold titulo-m mt-10 leading-[1.05]">
            {plataformas.map((p, i) => (
              <span key={p}>
                <span className="hover:text-rec transition-colors">{p}</span>
                {i < plataformas.length - 1 && <span className="text-text-faint font-normal"> / </span>}
              </span>
            ))}
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 mt-16 border-t border-border-dim">
          {[['13+', 'años en doblaje y post'], ['500+', 'proyectos de doblaje'], [String(total), 'plugins propios'], ['24 h', 'para responderte']].map(([v, l], i) => (
            <Reveal key={l} delay={i * 0.05} className={`pt-8 pb-2 border-border-dim ${i % 2 ? 'pl-6 border-l' : ''} ${i === 2 ? 'md:pl-6 md:border-l' : ''}`}>
              <div className="font-display font-bold text-5xl md:text-6xl tracking-tight">{v}</div>
              <div className="text-sm text-text-muted mt-2">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROYECTOS ── */}
      <section className="contenedor pb-24 md:pb-32">
        <Reveal className="flex items-end justify-between gap-6 mb-10">
          <Rotulo n="Trabajo">Proyectos seleccionados</Rotulo>
          <Link to="/proyectos" className="btn-ghost text-sm">Ver todos →</Link>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {destacados.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 0.08}>
              <a href={p.url} target="_blank" rel="noreferrer" className="group block">
                <div className="overflow-hidden rounded-2xl border border-border-dim aspect-[16/10]">
                  <img src={p.img} alt={p.titulo} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-start justify-between gap-4 mt-5">
                  <div>
                    <h3 className="titulo-s">{p.titulo}</h3>
                    <p className="text-text-muted text-sm mt-1.5">{p.tipo} · {p.anio}</p>
                  </div>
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
