import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal, Rotulo, CabeceraPagina, FormaDeOnda } from '../components/ui'
import { plataformas, whatsapp } from '../data/sitio'

const servicios = [
  { t: 'Edición y mezcla', d: 'Limpieza, edición precisa y mezcla para podcast, voz en off, música y doblaje. Entregas listas para broadcast y plataformas.', tags: ['Pro Tools', 'Podcast', 'Voz en off'] },
  { t: 'Master', d: 'Loudness por plataforma (Spotify, Apple Music, YouTube, broadcast), dither y entregables finales con su informe de medición.', tags: ['LUFS', 'Streaming', 'Broadcast'] },
  { t: 'Dirección de doblaje', d: 'Dirección de actores, sincronía labial, control de calidad y entrega de elementos al estándar de las grandes plataformas.', tags: ['ADR', 'Sincronía', 'QC'] },
  { t: 'QA de datos de voz para IA', d: 'Validación y curación de grabaciones para modelos de voz: texto a voz, clonación y asistentes conversacionales.', tags: ['TTS', 'Datasets'] },
]

const trayectoria = [
  ['2011', 'Inicio en la industria', 'Editor de audio y operador de grabación en estudios de doblaje de CDMX.'],
  ['2015', 'Gerente técnico', 'Gestión técnica de proyectos de doblaje para Netflix, Amazon y Disney.'],
  ['2019', 'Pro Tools Certified', 'Certificación oficial de Avid Pro Tools.'],
  ['2022', 'QA de datos de voz', 'Curación y validación de datasets para modelos de síntesis de voz.'],
  ['2024', 'Manu Moreno', 'Producción y plataforma digital para el ganador del Latin Grammy.'],
  ['2026', 'Audiovisual Code', 'Lanzamos AVC Suite: 41 plugins de audio hechos desde la cabina.'],
]

export default function AudioPage() {
  return (
    <main>
      <CabeceraPagina n="01" rotulo="Audio y doblaje" titulo={<>La voz detrás de las <span className="serif font-normal text-rec">grandes</span> plataformas.</>}
        bajada="13 años en estudios de primer nivel. Edición, mezcla, master y dirección de doblaje desde CDMX, para cualquier parte del mundo.">
        <a href={whatsapp('Hola Cristian, quiero cotizar un proyecto de audio.')} target="_blank" rel="noreferrer" className="btn-rec">Cotizar proyecto <ArrowRight size={16} /></a>
        <Link to="/plugins" className="btn-secondary">Mis plugins</Link>
      </CabeceraPagina>

      <Reveal><FormaDeOnda alto={90} /></Reveal>

      <section className="contenedor py-24 md:py-32">
        <Reveal><Rotulo n="A">Servicios</Rotulo></Reveal>
        <div className="grid md:grid-cols-2 mt-10 border-t border-border-dim">
          {servicios.map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 0.06} className={`py-10 md:py-12 border-b border-border-dim ${i % 2 ? 'md:pl-10 md:border-l' : 'md:pr-10'}`}>
              <span className="font-mono text-xs text-text-faint">0{i + 1}</span>
              <h2 className="titulo-s mt-3">{s.t}</h2>
              <p className="text-text-muted leading-relaxed mt-4 max-w-md">{s.d}</p>
              <div className="flex flex-wrap gap-2 mt-6">{s.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border-dim bg-surface/40">
        <div className="contenedor py-24 md:py-32 grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
          <Reveal>
            <Rotulo n="B">Créditos</Rotulo>
            <h2 className="titulo-m mt-6">He trabajado en proyectos para</h2>
            <p className="text-text-muted leading-relaxed mt-6 max-w-sm">Desde estudios de doblaje en CDMX, en producciones de las principales plataformas y cadenas.</p>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 sm:grid-cols-4 border-l border-t border-border-dim">
            {plataformas.map(p => (
              <div key={p} className="aspect-[4/3] flex items-center justify-center text-center px-3 border-r border-b border-border-dim font-display font-semibold text-lg md:text-xl tracking-tight text-text-muted hover:text-text-primary hover:bg-surface transition-colors">{p}</div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="contenedor py-24 md:py-32">
        <Reveal><Rotulo n="C">Trayectoria</Rotulo></Reveal>
        <div className="mt-10">
          {trayectoria.map(([a, t, d], i) => (
            <Reveal key={a} delay={i * 0.04} className="grid grid-cols-[72px_1fr] md:grid-cols-[160px_1fr_1.2fr] gap-x-6 gap-y-2 py-7 border-t border-border-dim last:border-b items-baseline">
              <span className="font-mono text-sm text-rec">{a}</span>
              <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight">{t}</h3>
              <p className="text-text-muted leading-relaxed col-start-2 md:col-start-3">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
