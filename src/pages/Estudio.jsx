import { Link } from 'react-router-dom'
import { ArrowRight, Radio, Scissors, Megaphone, Users } from 'lucide-react'
import logoFreemium from '../assets/logos/logo-freemium.svg'
import logoPulso    from '../assets/logos/logo-pulso-creativo.svg'

const services = [
  {
    icon: <Radio size={22} />,
    title: 'Producción de Podcast',
    desc: 'Edición completa de episodios: limpieza de audio, música de intro/outro, efectos, masterización y exportación para todas las plataformas.',
    tags: ['Podcast', 'Pro Tools', 'Masterización', 'RSS'],
  },
  {
    icon: <Scissors size={22} />,
    title: 'Edición de Audio & Video',
    desc: 'Edición de episodios de podcast y contenido de video para YouTube, Reels e Instagram. Cuts rápidos, subtítulos y diseño de thumbnails.',
    tags: ['Edición', 'YouTube', 'Reels', 'Thumbnails'],
  },
  {
    icon: <Megaphone size={22} />,
    title: 'Marketing Digital (con Freemium)',
    desc: 'En alianza con Freemium Studio: estrategia en redes, producción de contenido, fotografía, video y diseño gráfico para marcas y creadores.',
    tags: ['RRSS', 'Contenido', 'Video', 'Diseño'],
  },
  {
    icon: <Users size={22} />,
    title: 'Grabación en Estudio',
    desc: 'Acceso a estudio de grabación profesional vía alianza con Freemium Studio en CDMX. Locución, podcast, demos vocales y narración.',
    tags: ['Grabación', 'CDMX', 'Locución', 'Freemium'],
  },
]

export default function EstudioPage() {
  return (
    <main className="pt-[68px]">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(245,158,11,0.07) 0%, transparent 60%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="badge badge-amber animate-fade-up mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-accent animate-pulse-dot" />
              03 · Estudio & Podcast
            </div>
            <h1
              className="animate-fade-up-d1"
              style={{
                fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                fontSize: 'clamp(56px, 9vw, 110px)',
                lineHeight: 0.92,
                color: 'white',
              }}
            >
              Producción <span className="text-grad-amber">integral</span>
            </h1>
            <p className="text-text-muted text-lg leading-relaxed mt-6 max-w-xl animate-fade-up-d2">
              Podcast, grabación, edición y marketing digital. Solo o en alianza con Freemium Studio — el equipo creativo completo que tu marca necesita.
            </p>
            <div className="flex flex-wrap gap-3 mt-8 animate-fade-up-d3">
              <a
                href="https://wa.me/5215500000000"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ background: '#F59E0B', color: '#07090E' }}
              >
                Cotizar producción <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="divider mx-6" />

      {/* ── SERVICIOS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="section-label mb-3">Servicios</p>
        <h2
          className="text-white mb-12"
          style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(32px, 4.5vw, 56px)', lineHeight: 1 }}
        >
          Sonido, imagen y <span className="text-grad-amber">estrategia</span>
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {services.map(s => (
            <div key={s.title} className="glass-card p-7">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B' }}>
                {s.icon}
              </div>
              <h3 className="text-text-primary font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map(t => (
                  <span key={t} className="badge text-xs" style={{ background: 'rgba(245,158,11,0.08)', color: '#F59E0B' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CASO INCORRECTO ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <p className="section-label mb-3">Proyecto destacado</p>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="badge badge-amber mb-4">Podcast en activo</div>
              <h2
                className="text-white mb-4"
                style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 0.95 }}
              >
                Incorrecto
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                Podcast conducido por <strong className="text-text-primary">Enzo Fortuni y Carlos Tobón</strong>, con participación de <strong className="text-text-primary">Cristina Hernández</strong>. Cristian produce el audio completo de cada episodio: edición, mezcla, diseño sonoro y miniaturas.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Edición de audio', 'Diseño sonoro', 'Miniaturas', 'Masterización'].map(t => (
                  <span key={t} className="badge text-xs" style={{ background: 'rgba(245,158,11,0.08)', color: '#F59E0B' }}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              <div
                className="rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4"
                style={{ background: 'rgba(245,158,11,0.06)', border: '0.5px solid rgba(245,158,11,0.2)', minHeight: 220 }}
              >
                <img src={logoPulso} alt="Pulso Creativo" className="h-8 w-auto opacity-60" />
                <p className="text-text-muted text-sm">Producción mensual continua · Episodios semanales</p>
                <div className="flex gap-6 mt-2">
                  <div className="text-center">
                    <div className="font-mono font-bold text-xl" style={{ color: '#F59E0B' }}>2K+</div>
                    <div className="text-text-faint text-xs mt-0.5">seguidores</div>
                  </div>
                  <div className="text-center">
                    <div className="font-mono font-bold text-xl" style={{ color: '#F59E0B' }}>50+</div>
                    <div className="text-text-faint text-xs mt-0.5">episodios</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ALIANZA FREEMIUM ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div
            className="rounded-2xl p-10 md:p-14"
            style={{ background: 'rgba(245,158,11,0.04)', border: '0.5px solid rgba(245,158,11,0.15)' }}
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="badge badge-amber mb-4">Alianza estratégica</div>
                <img src={logoFreemium} alt="Freemium Studio" className="h-8 w-auto mb-5 opacity-80" />
                <h2
                  className="text-white mb-4"
                  style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1 }}
                >
                  El equipo completo
                </h2>
                <p className="text-text-muted leading-relaxed">
                  A través de Freemium Studio tienes acceso a estudio de grabación, producción de video, fotografía, marketing en redes y diseño gráfico — todo bajo el mismo techo que el audio de Cristian.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['Estudio de grabación', 'Producción de video', 'Marketing digital', 'Fotografía', 'Diseño gráfico', 'Eventos'].map(s => (
                  <div
                    key={s}
                    className="rounded-xl p-4 text-sm font-medium"
                    style={{ background: 'rgba(245,158,11,0.06)', border: '0.5px solid rgba(245,158,11,0.12)', color: '#E6EDF3' }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2
            className="text-white mb-6"
            style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 0.95 }}
          >
            ¿Arrancamos tu <span className="text-grad-amber">podcast</span>?
          </h2>
          <p className="text-text-muted max-w-md mx-auto mb-10 leading-relaxed">
            Desde la grabación hasta la distribución. Con estudio propio y equipo completo disponible.
          </p>
          <a
            href="https://wa.me/5215500000000"
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-lg px-8 py-4"
            style={{ background: '#F59E0B', color: '#07090E' }}
          >
            Hablemos <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  )
}
