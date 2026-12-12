import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mic2, Code2, Radio, ExternalLink } from 'lucide-react'
import CredentialStrip from '../components/CredentialStrip'
import loyalImg from '../assets/screenshots/loyal-transportation.jpg'
import manuImg  from '../assets/screenshots/manu-moreno.jpg'
import calmaImg from '../assets/plugins/calma.jpg'
import eqImg    from '../assets/plugins/eq.jpg'
import huecoImg from '../assets/plugins/hueco.jpg'
import { categorias, total } from '../data/plugins'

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


// ── World card data ──
const worlds = [
  {
    id: 'audio',
    slug: '/audio',
    cls: 'audio',
    accentColor: '#4FD8E8',
    badgeCls: 'badge-cyan',
    icon: <Mic2 size={28} />,
    num: '01',
    title: 'Audio &\nDoblaje',
    subtitle: '13 años en la industria',
    desc: 'Edición, mezcla, masterización, dirección de doblaje y QA de datasets de IA para voz. Créditos con artistas y marcas de primera línea.',
    chips: ['Pro Tools', 'Doblaje', 'Mixing', 'IA Audio'],
    stat: { value: '13+', label: 'años de experiencia' },
  },
  {
    id: 'digital',
    slug: '/digital',
    cls: 'digital',
    accentColor: '#9B7BFF',
    badgeCls: 'badge',
    icon: <Code2 size={28} />,
    num: '02',
    title: 'Web &\nAutomatización',
    subtitle: 'Sitios que trabajan solos',
    desc: 'Landing pages de alta conversión, automatizaciones n8n y flujos de IA que capturan leads y notifican en tiempo real.',
    chips: ['React', 'Vite', 'n8n', 'Cloudflare'],
    stat: { value: '10+', label: 'proyectos entregados' },
  },
  {
    id: 'estudio',
    slug: '/estudio',
    cls: 'estudio',
    accentColor: '#F59E0B',
    badgeCls: 'badge-amber',
    icon: <Radio size={28} />,
    num: '03',
    title: 'Estudio &\nPodcast',
    subtitle: 'Producción integral',
    desc: 'Grabación, edición de podcast, producción de contenido y marketing digital. Alianza con Freemium Studio en CDMX.',
    chips: ['Podcast', 'Grabación', 'Mezcla', 'Marketing'],
    stat: { value: '2K+', label: 'seguidores en Incorrecto' },
  },
]

// ── Featured projects ──
const projects = [
  {
    title: 'Loyal Transportation',
    type: 'Landing Page',
    accentColor: '#9B7BFF',
    tags: ['React', 'Cloudflare', 'Dark Cinematic'],
    desc: 'Sitio web dark cinematic para empresa de transporte ejecutivo de lujo en CDMX.',
    url: 'https://loyal-transportation.com',
    screenshot: loyalImg,
  },
  {
    title: 'Manu Moreno',
    type: 'Plataforma educativa',
    accentColor: '#4FD8E8',
    tags: ['React', 'Vite', 'Latin Grammy'],
    desc: 'Plataforma de cursos del compositor y ganador del Latin Grammy Manu Moreno.',
    url: 'https://manumoreno.mx',
    screenshot: manuImg,
  },
  {
    title: 'Incorrecto Podcast',
    type: 'Producción de audio',
    accentColor: '#F59E0B',
    tags: ['Pro Tools', 'Edición', 'Diseño sonoro'],
    desc: 'Producción mensual de audio y miniaturas para Incorrecto con Cristina Hernández.',
    url: null,
    screenshot: null,
  },
]

function WorldCard({ w }) {
  return (
    <Link to={w.slug} className={`world-card ${w.cls} p-8 flex flex-col gap-6 group`}>
      <div className="flex items-start justify-between">
        <div
          className={`badge ${w.badgeCls} text-xs`}
          style={{ color: w.accentColor, background: `${w.accentColor}18` }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: w.accentColor }} />
          {w.num}
        </div>
        <span style={{ color: w.accentColor, opacity: 0.7, transition: 'opacity 0.3s' }} className="group-hover:opacity-100">
          <ArrowRight size={18} />
        </span>
      </div>

      <div>
        <div style={{ color: w.accentColor }} className="mb-3">{w.icon}</div>
        <h2
          className="font-display text-white leading-none mb-3"
          style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(36px,4vw,52px)', lineHeight: 0.95, whiteSpace: 'pre-line' }}
        >
          {w.title}
        </h2>
        <p className="text-text-muted text-sm font-mono" style={{ color: w.accentColor + 'CC' }}>
          {w.subtitle}
        </p>
      </div>

      <p className="text-text-muted text-sm leading-relaxed flex-1">{w.desc}</p>

      <div className="flex flex-wrap gap-2">
        {w.chips.map(c => (
          <span key={c} className="badge-muted badge text-xs">{c}</span>
        ))}
      </div>

      <div
        className="pt-4 border-t flex items-center justify-between"
        style={{ borderColor: `${w.accentColor}22` }}
      >
        <div>
          <div className="font-mono font-bold text-2xl" style={{ color: w.accentColor }}>{w.stat.value}</div>
          <div className="text-text-faint text-xs mt-0.5">{w.stat.label}</div>
        </div>
        <span
          className="text-xs font-medium flex items-center gap-1.5 transition-all group-hover:gap-2.5"
          style={{ color: w.accentColor }}
        >
          Ver más <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}

function ProjectCard({ p }) {
  const accent = p.accentColor
  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="badge text-xs" style={{ color: accent, background: accent + '18' }}>
            {p.type}
          </span>
        </div>
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer"
            className="text-text-faint hover:text-text-primary transition-colors p-1">
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {/* Visual */}
      <div className="h-36 rounded-xl overflow-hidden"
        style={{ border: `0.5px solid ${accent}20` }}>
        {p.screenshot ? (
          <img src={p.screenshot} alt={p.title} className="w-full h-full object-cover object-top" style={{ filter: 'brightness(0.8)' }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${accent}0D, rgba(7,9,14,0.9))` }}>
            <span className="font-mono text-xs" style={{ color: accent + '60' }}>{p.title}</span>
          </div>
        )}
      </div>

      <div>
        <h3 className="text-text-primary font-semibold text-lg">{p.title}</h3>
        <p className="text-text-muted text-sm mt-1 leading-relaxed">{p.desc}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {p.tags.map(t => (
          <span key={t} className="badge-muted badge text-xs">{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main className="pt-[68px]">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div>
            <div className="badge animate-fade-up mb-6">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: '#6EE7A0' }} />
              Beta abierta · AVC Suite
            </div>
            <h1
              className="text-white animate-fade-up-d1"
              style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(54px, 7.4vw, 104px)', lineHeight: 0.9 }}
            >
              Ingeniero de audio.<br />
              <span style={{ color: '#4FD8E8' }}>Hago las herramientas</span><br />
              que uso.
            </h1>
            <p className="text-text-muted text-lg leading-relaxed max-w-xl mt-6 animate-fade-up-d2">
              13 años en edición, mezcla, doblaje y post. Ahora, con <span className="text-text-primary font-medium">Audiovisual Code</span>,
              lanzamos una suite de plugins de audio pensada desde la cabina: nombres claros, sonido honesto.
            </p>
            <div className="flex flex-wrap gap-3 mt-9 animate-fade-up-d3">
              <Link to="/beta" className="btn-primary">
                Probar la beta gratis 30 días <ArrowRight size={16} />
              </Link>
              <Link to="/plugins" className="btn-secondary">Ver los {total} plugins</Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 font-mono text-xs text-text-muted animate-fade-up-d3">
              <span>13+ años en audio</span><span>·</span><span>Pro Tools Certified</span><span>·</span><span>Doblaje y post</span><span>·</span><span>CDMX</span>
            </div>
          </div>

          {/* Plugins reales, en capas */}
          <div className="relative h-[340px] sm:h-[420px] lg:h-[480px] animate-fade-up-d2">
            <img src={eqImg} alt="AVC EQ" className="absolute right-0 top-0 w-[78%] rounded-xl"
              style={{ border: '1px solid #26303F', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: 'rotate(2deg)' }} />
            <img src={calmaImg} alt="AVC Reducción de ruido" className="absolute left-0 bottom-0 w-[80%] rounded-xl"
              style={{ border: '1px solid #26303F', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', transform: 'rotate(-1.5deg)' }} />
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="divider mx-6" />

      {/* ── TRES MUNDOS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-12">
          <p className="section-label mb-3">Lo que hago</p>
          <h2
            className="text-white"
            style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(36px,5vw,60px)', lineHeight: 1 }}
          >
            Tres mundos,{' '}
            <span className="text-grad">un mismo estándar</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-lg text-sm leading-relaxed">
            No hago "un poco de todo" — tengo expertise real en cada área, con proyectos y clientes que lo respaldan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {worlds.map(w => <WorldCard key={w.id} w={w} />)}
        </div>
      </section>

      {/* ── AVC SUITE ── */}
      <section style={{ borderTop: '1px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <div>
              <p className="section-label mb-3">Audiovisual Code · AVC Suite</p>
              <h2 className="text-white" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(40px,5vw,64px)', lineHeight: 0.95 }}>
                {total} plugins.<br /><span style={{ color: '#4FD8E8' }}>Cada nombre dice lo que hace.</span>
              </h2>
              <p className="text-text-muted mt-5 max-w-md leading-relaxed">
                Reducción de ruido, EQ, compresores, reverbs, loudness y más. AU y VST3 para Mac (Apple Silicon e Intel);
                Pro Tools llega cuando tengamos la firma de Avid.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/beta" className="btn-primary">Quiero probarlos <ArrowRight size={16} /></Link>
                <Link to="/plugins" className="btn-ghost">Ver la lista completa</Link>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {categorias.map(c => (
                <Link to="/plugins" key={c.nombre} className="panel p-5 hover:border-[#3A4656] transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold" style={{ color: c.color }}>{c.nombre}</span>
                    <span className="font-mono text-xs text-text-muted">{c.plugins.length}</span>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">{c.plugins.slice(0, 4).map(p => p.nombre).join(' · ')}{c.plugins.length > 4 ? '…' : ''}</p>
                </Link>
              ))}
              <img src={huecoImg} alt="AVC Ducking" className="rounded-xl sm:col-span-2" style={{ border: '1px solid #26303F' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── CREDENTIAL STRIP ── */}
      <div style={{ borderTop: '0.5px solid #1E2730', borderBottom: '0.5px solid #1E2730' }}>
        <CredentialStrip />
      </div>

      {/* ── PROYECTOS DESTACADOS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-label mb-3">Portfolio</p>
            <h2
              className="text-white"
              style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1 }}
            >
              Trabajo <span className="text-grad-cyan">real</span>,<br />resultados reales
            </h2>
          </div>
          <Link to="/proyectos" className="btn-ghost hidden sm:flex">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {projects.map(p => <ProjectCard key={p.title} p={p} />)}
        </div>

        <div className="mt-6 sm:hidden">
          <Link to="/proyectos" className="btn-ghost w-full justify-center">
            Ver todos los proyectos <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section
        className="relative overflow-hidden"
        style={{ borderTop: '0.5px solid #1E2730' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(155,123,255,0.08) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
          <p className="section-label mb-6">¿Tienes un proyecto?</p>
          <h2
            className="text-white mb-6"
            style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(40px,7vw,88px)', lineHeight: 0.95 }}
          >
            Trabajemos <span className="text-grad">juntos</span>
          </h2>
          <p className="text-text-muted text-lg max-w-md mx-auto mb-10 leading-relaxed">
            Sin agencias, sin intermediarios. Hablo directo y entrego en tiempo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/5215500000000"
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-lg px-8 py-4"
            >
              Escríbeme por WhatsApp <ArrowRight size={18} />
            </a>
            <Link to="/contacto" className="btn-secondary text-lg px-8 py-4">
              Formulario de contacto
            </Link>
          </div>
          <p className="text-text-faint text-sm mt-6 font-mono">
            Respondo en menos de 24 horas · CDMX · 100% remoto
          </p>
        </div>
      </section>
    </main>
  )
}
