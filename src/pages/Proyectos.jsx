import { useRef, useEffect } from 'react'
import { ExternalLink, Lock, Crown } from 'lucide-react'
import loyalImg from '../assets/screenshots/loyal-transportation.jpg'
import manuImg  from '../assets/screenshots/manu-moreno.jpg'

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('revealed'); obs.unobserve(el) }
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function ProjectCard({ p, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal glass-card flex flex-col overflow-hidden group"
      style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
      {/* Visual */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        {p.screenshot ? (
          <img src={p.screenshot} alt={p.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ filter: 'brightness(0.85)' }} />
        ) : p.isDubpilot ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3"
            style={{ background: 'linear-gradient(135deg, rgba(155,123,255,0.15), rgba(79,216,232,0.08))' }}>
            <Lock size={28} style={{ color: '#9B7BFF', opacity: 0.5 }} />
            <div className="text-center px-4">
              <div className="font-mono font-bold text-lg" style={{ color: '#9B7BFF' }}>dubpilot</div>
              <div className="text-text-faint text-xs mt-1">Vista previa no disponible</div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${p.color}12, rgba(7,9,14,0.9))`, border: `0.5px dashed ${p.color}25` }}>
            <span className="font-mono text-xs" style={{ color: p.color + '70' }}>{p.title}</span>
          </div>
        )}
        {/* Badge tipo overlay */}
        <div className="absolute top-3 left-3">
          <span className="badge text-xs" style={{ color: p.color, background: p.color + '25', backdropFilter: 'blur(8px)' }}>
            {p.type}
          </span>
        </div>
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer"
            className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'rgba(7,9,14,0.8)', backdropFilter: 'blur(8px)', color: '#E6EDF3' }}>
            <ExternalLink size={13} />
          </a>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-text-primary font-semibold text-base leading-snug">{p.title}</h3>
          {p.isDubpilot && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg shrink-0"
              style={{ background: 'rgba(155,123,255,0.1)', border: '0.5px solid rgba(155,123,255,0.25)' }}>
              <Crown size={10} style={{ color: '#B8A2FF' }} />
              <span className="text-xs font-mono" style={{ color: '#B8A2FF' }}>CEO</span>
            </div>
          )}
        </div>
        <p className="text-text-muted text-sm leading-relaxed flex-1">{p.desc}</p>
        {p.isDubpilot && (
          <div className="p-3 rounded-xl text-sm"
            style={{ background: 'rgba(155,123,255,0.06)', border: '0.5px solid rgba(155,123,255,0.2)' }}>
            <div className="flex items-center gap-2 mb-1">
              <Lock size={12} style={{ color: '#B8A2FF' }} />
              <span className="font-medium text-xs" style={{ color: '#B8A2FF' }}>Próximo lanzamiento</span>
            </div>
            <p className="text-text-muted text-xs leading-relaxed">SaaS en desarrollo. Actualmente en fase privada. Cristian es CEO y cofundador.</p>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {p.tags.map(t => <span key={t} className="badge-muted badge text-xs">{t}</span>)}
        </div>
      </div>
    </div>
  )
}

const projects = [
  {
    title: 'Loyal Transportation',
    type: 'Landing Page · Web',
    world: 'Web & Automatización',
    url: 'https://loyal-transportation.com',
    screenshot: loyalImg,
    desc: 'Sitio web dark cinematic para empresa de transporte ejecutivo de lujo en CDMX. Desplegado en Cloudflare Workers.',
    tags: ['React', 'Cloudflare Workers', 'Dark Cinematic'],
    color: '#9B7BFF',
  },
  {
    title: 'Manu Moreno',
    type: 'Plataforma educativa · Web',
    world: 'Web & Automatización',
    url: 'https://manumoreno.mx',
    screenshot: manuImg,
    desc: 'Plataforma de cursos online para el compositor ganador del Latin Grammy Manu Moreno.',
    tags: ['React', 'Vite', 'Stripe', 'Supabase'],
    color: '#4FD8E8',
  },
  {
    title: 'Orden Seguridad Privada',
    type: 'Sitio corporativo · Web',
    world: 'Web & Automatización',
    url: null,
    screenshot: null,
    desc: 'Sitio corporativo para empresa de seguridad privada en CDMX. Stack moderno, entrega en 7 días.',
    tags: ['React', 'Vite', 'Cloudflare', 'shadcn/ui'],
    color: '#F59E0B',
  },
  {
    title: 'Dubpilot',
    type: 'SaaS · Fundador',
    world: 'Producto Propio',
    url: null,
    screenshot: null,
    isDubpilot: true,
    desc: 'Plataforma SaaS de gestión de doblaje con módulo de llamados a actores por WhatsApp con IA. Cristian es CEO y cofundador. Actualmente en desarrollo privado — aún no sale a venta.',
    tags: ['Next.js', 'Supabase', 'Claude API', 'WhatsApp API', 'CEO'],
    color: '#9B7BFF',
  },
  {
    title: 'Incorrecto Podcast',
    type: 'Producción de audio',
    world: 'Estudio & Podcast',
    url: null,
    screenshot: null,
    desc: 'Producción mensual completa: edición de episodios, mezcla, masterización, diseño sonoro y miniaturas.',
    tags: ['Pro Tools', 'Edición', 'Podcast', 'Diseño sonoro'],
    color: '#F59E0B',
  },
]

export default function ProyectosPage() {
  const heroRef = useReveal()
  return (
    <main className="pt-[68px] overflow-x-hidden">
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(155,123,255,0.08) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-6">
          <div ref={heroRef} className="reveal max-w-2xl mb-16">
            <p className="section-label mb-3">Portfolio completo</p>
            <h1 className="text-white" style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(52px, 8vw, 96px)', lineHeight: 0.95
            }}>
              Proyectos <span className="text-grad">reales</span>,<br />
              resultados reales
            </h1>
            <p className="text-text-muted mt-5 leading-relaxed">
              Trabajo con brief claro, entrega en tiempo y comunicación directa. Sin agencias, sin intermediarios.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
