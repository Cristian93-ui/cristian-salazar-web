import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mic2, Headphones, Wand2, Cpu, CheckCircle2 } from 'lucide-react'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('revealed'); obs.unobserve(el) }
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

// Waveform CSS pura
function Waveform({ bars = 28, color = '#4FD8E8' }) {
  return (
    <div className="flex items-center gap-[3px]" aria-hidden style={{ height: 56 }}>
      {Array.from({ length: bars }).map((_, i) => (
        <span key={i} className="block rounded-full" style={{
          width: 3, background: color,
          opacity: 0.3 + (Math.sin(i * 0.55) * 0.5 + 0.5) * 0.6,
          animation: `waveBar ${0.9 + (i % 5) * 0.15}s ${(i % 6) * 0.1}s ease-in-out infinite`,
          height: `${14 + Math.sin(i * 0.65) * 18 + (i % 3) * 5}px`,
        }} />
      ))}
    </div>
  )
}

// Stat animada
function StatCard({ value, label, delay }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal text-center ${delay ?? ''}`}>
      <div className="text-grad-cyan font-mono mb-1"
        style={{ fontFamily: "'Barlow Condensed',Impact,sans-serif", fontSize: 'clamp(44px,6vw,80px)', lineHeight: 1 }}>
        {value}
      </div>
      <div className="text-text-muted text-xs uppercase tracking-widest font-mono">{label}</div>
    </div>
  )
}

// Service card con su propio ref
function ServiceCard({ s, delay }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal glass-card p-8 ${delay ?? ''}`}>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: 'rgba(79,216,232,0.1)', color: '#4FD8E8' }}>
        {s.icon}
      </div>
      <h3 className="text-text-primary font-semibold text-xl mb-3">{s.title}</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-5">{s.desc}</p>
      <div className="flex flex-wrap gap-2">
        {s.tags.map(t => (
          <span key={t} className="badge text-xs" style={{ background: 'rgba(79,216,232,0.08)', color: '#4FD8E8' }}>{t}</span>
        ))}
      </div>
    </div>
  )
}

// Timeline item con su propio ref
function TimelineItem({ t, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal relative mb-10 last:mb-0" style={{ transitionDelay: `${i * 0.08}s` }}>
      <div className="absolute -left-[29px] w-4 h-4 rounded-full border-2 flex items-center justify-center"
        style={{ borderColor: '#4FD8E8', background: '#07090E', top: 6 }}>
        <span className="w-2 h-2 rounded-full" style={{ background: '#4FD8E8' }} />
      </div>
      <div className="glass-card p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="font-mono text-sm font-bold" style={{ color: '#4FD8E8' }}>{t.year}</span>
          <span className="text-text-faint">·</span>
          <h3 className="text-text-primary font-semibold">{t.title}</h3>
        </div>
        <p className="text-text-muted text-sm leading-relaxed">{t.desc}</p>
      </div>
    </div>
  )
}

// Network logo card
function NetworkCard({ name, label, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal flex flex-col items-center gap-2 group"
      style={{ transitionDelay: `${i * 0.05}s` }}>
      <div className="w-full aspect-video rounded-xl flex items-center justify-center transition-all duration-300"
        style={{ background: 'rgba(255,255,255,0.03)', border: '0.5px solid #1E2730' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(79,216,232,0.3)'; e.currentTarget.style.background = 'rgba(79,216,232,0.04)' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E2730'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
      >
        <span className="font-mono font-bold text-text-faint group-hover:text-text-muted transition-colors text-center leading-tight px-1"
          style={{ fontSize: 'clamp(9px, 1.4vw, 14px)', letterSpacing: '0.05em' }}>
          {name}
        </span>
      </div>
      <span className="text-text-faint text-xs font-mono">{label}</span>
    </div>
  )
}

const networks = [
  { name: 'NETFLIX', label: 'Netflix' },
  { name: 'DISNEY+', label: 'Disney+' },
  { name: 'HBO', label: 'HBO' },
  { name: 'AMAZON\nPRIME', label: 'Amazon Prime' },
  { name: 'NAT GEO', label: 'National Geographic' },
  { name: 'FOX', label: 'Fox' },
  { name: 'NBC', label: 'NBC' },
  { name: 'BBC', label: 'BBC' },
]

const services = [
  { icon: <Headphones size={24} />, title: 'Edición y Mezcla', desc: 'Edición precisa, limpieza de ruido, mezcla profesional. Podcast, voiceover, música y doblaje. Entrega broadcast-ready.', tags: ['Pro Tools', 'iZotope', 'Podcast', 'Voiceover'] },
  { icon: <Wand2 size={24} />,     title: 'Masterización',    desc: 'Para plataformas digitales y broadcast. Normalización LUFS, dithering y entrega final lista para Spotify, Apple Music y YouTube.', tags: ['Mastering', 'LUFS', 'Streaming', 'Broadcast'] },
  { icon: <Mic2 size={24} />,      title: 'Dirección de Doblaje', desc: '13 años dirigiendo actores de voz. Supervisión de lip sync, control de calidad, entrega de elementos doblados al estándar de las grandes plataformas.', tags: ['ADR', 'Lip Sync', 'QC', 'Dirección'] },
  { icon: <Cpu size={24} />,       title: 'QA Datasets de IA', desc: 'Validación y curación de datasets de voz para entrenar modelos de síntesis. TTS, voice cloning y IA conversacional.', tags: ['IA', 'TTS', 'Dataset', 'Voice AI'] },
]

const timeline = [
  { year: '2011', title: 'Inicio en la industria', desc: 'Primeros pasos como editor de audio y operador de grabación en estudios de CDMX.' },
  { year: '2015', title: 'Technical Manager', desc: 'Gestión técnica completa de proyectos de doblaje para Netflix, Amazon y Disney en estudio de primer nivel.' },
  { year: '2019', title: 'Pro Tools Certified', desc: 'Certificación oficial Avid Pro Tools — la suite estándar de la industria de audio y post-producción.' },
  { year: '2022', title: 'QA de Datasets IA', desc: 'Curación y validación de datasets de voz para modelos de síntesis y sistemas TTS.' },
  { year: '2024', title: 'Manu Moreno · Latin Grammy', desc: 'Producción y desarrollo digital para el compositor y ganador del Latin Grammy Manu Moreno.' },
]

export default function AudioPage() {
  const heroRef  = useReveal()
  const statsRef = useReveal()
  const netRef   = useReveal()
  const servRef  = useReveal()
  const tlRef    = useReveal()
  const ctaRef   = useReveal()

  return (
    <main className="pt-[68px] overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-[88vh] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 80% 70% at 10% 50%, rgba(79,216,232,0.07) 0%, transparent 55%), #07090E'
        }} />
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

        {/* Waveform de fondo */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-15 pointer-events-none hidden lg:block">
          <Waveform bars={38} color="#4FD8E8" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <div ref={heroRef} className="reveal max-w-3xl">
            <div className="badge badge-cyan mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse-dot" />
              01 · Audio & Doblaje
            </div>
            <h1 style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(60px, 10vw, 118px)',
              lineHeight: 0.9, color: 'white',
            }}>
              La voz detrás<br />
              <span className="text-grad-cyan">de las grandes</span><br />
              plataformas
            </h1>
            <p className="text-text-muted text-lg md:text-xl leading-relaxed mt-6 max-w-xl">
              13 años en estudios de primer nivel. Pro Tools Certified. Proyectos para Netflix, Disney, HBO, Amazon y más — desde CDMX para el mundo.
            </p>
            <div className="flex flex-wrap gap-3 mt-9">
              <a href="https://wa.me/5215500000000" target="_blank" rel="noreferrer"
                className="btn-primary" style={{ background: '#4FD8E8', color: '#07090E' }}>
                Cotizar proyecto <ArrowRight size={16} />
              </a>
              <Link to="/contacto" className="btn-secondary"
                style={{ color: '#4FD8E8', borderColor: 'rgba(79,216,232,0.35)' }}>
                Más información
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ borderTop: '0.5px solid #1E2730', borderBottom: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCard value="13+" label="Años de experiencia" delay="reveal-d1" />
          <StatCard value="500+" label="Proyectos de doblaje" delay="reveal-d2" />
          <StatCard value="8+" label="Plataformas internacionales" delay="reveal-d3" />
          <StatCard value="Pro" label="Avid Pro Tools Certified" delay="reveal-d4" />
        </div>
      </section>

      {/* ── NETWORKS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={netRef} className="reveal text-center mb-14">
            <p className="section-label mb-3">Plataformas & redes</p>
            <h2 style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white'
            }}>
              He trabajado proyectos para
            </h2>
            <p className="text-text-muted mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              En estudios de doblaje de primer nivel en CDMX, he contribuido a producciones de las principales plataformas y cadenas internacionales.
            </p>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {networks.map((n, i) => (
              <NetworkCard key={n.name} name={n.name} label={n.label} i={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider mx-6" />

      {/* ── SERVICIOS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div ref={servRef} className="reveal mb-14">
          <p className="section-label mb-3">Servicios</p>
          <h2 style={{
            fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
            fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white'
          }}>
            Qué puedo hacer <span className="text-grad-cyan">por tu proyecto</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} delay={`reveal-d${(i % 2) + 1}`} />
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-4xl mx-auto px-6 py-24">
          <div ref={tlRef} className="reveal text-center mb-14">
            <p className="section-label mb-3">Trayectoria</p>
            <h2 style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white'
            }}>
              De la cabina al <span className="text-grad-cyan">mundo digital</span>
            </h2>
          </div>
          <div className="relative pl-8 border-l" style={{ borderColor: '#26303F' }}>
            {timeline.map((t, i) => (
              <TimelineItem key={i} t={t} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div ref={ctaRef} className="reveal max-w-7xl mx-auto px-6 py-28 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-xl"
            style={{ background: 'rgba(79,216,232,0.06)', border: '0.5px solid rgba(79,216,232,0.2)' }}>
            <CheckCircle2 size={14} style={{ color: '#4FD8E8' }} />
            <span className="text-sm" style={{ color: '#4FD8E8' }}>Disponible para proyectos</span>
          </div>
          <h2 className="text-white mb-6" style={{
            fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
            fontSize: 'clamp(40px,6vw,80px)', lineHeight: 0.95
          }}>
            ¿Tienes un proyecto de <span className="text-grad-cyan">audio</span>?
          </h2>
          <p className="text-text-muted max-w-md mx-auto mb-10 leading-relaxed">
            Edición, mezcla, masterización o dirección de doblaje. Te respondo en menos de 24 horas.
          </p>
          <a href="https://wa.me/5215500000000" target="_blank" rel="noreferrer"
            className="btn-primary text-lg px-8 py-4"
            style={{ background: '#4FD8E8', color: '#07090E' }}>
            Hablemos por WhatsApp <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  )
}
