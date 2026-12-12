import { useState } from 'react'
import { ArrowRight, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'

const serviceOptions = [
  'Edición / Mezcla de Audio',
  'Masterización',
  'Dirección de Doblaje',
  'QA de Datasets IA',
  'Landing Page',
  'Automatización n8n',
  'IA aplicada al negocio',
  'Producción de Podcast',
  'Grabación en Estudio',
  'Otro',
]

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', email: '', servicio: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    const msg = `Hola Cristian! Me llamo ${form.nombre}. Me interesa: ${form.servicio}. ${form.mensaje} Mi email: ${form.email}`
    window.open(`https://wa.me/5215500000000?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
  }

  return (
    <main className="pt-[68px]">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(155,123,255,0.1) 0%, transparent 70%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="badge animate-fade-up mb-6 mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
            Disponible ahora
          </div>
          <h1
            className="text-white animate-fade-up-d1"
            style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(56px, 9vw, 110px)',
              lineHeight: 0.92,
            }}
          >
            Trabajemos <span className="text-grad">juntos</span>
          </h1>
          <p className="text-text-muted text-lg mt-6 max-w-lg mx-auto leading-relaxed animate-fade-up-d2">
            Cuéntame tu proyecto. Sin formularios eternos ni esperas — me comprometo a responder en menos de 24 horas.
          </p>
        </div>
      </section>

      <div className="divider mx-6" />

      {/* ── CONTACTO GRID ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Info lateral */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div>
              <p className="section-label mb-5">Canales directos</p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/5215500000000"
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card p-4 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(79,216,232,0.1)', color: '#4FD8E8' }}>
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="text-text-primary text-sm font-medium">WhatsApp</div>
                    <div className="text-text-muted text-xs">Respuesta más rápida</div>
                  </div>
                  <ArrowRight size={14} className="ml-auto text-text-faint group-hover:text-accent transition-colors" />
                </a>

                <a
                  href="mailto:hola@cristiansalazar.com.mx"
                  className="glass-card p-4 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(155,123,255,0.1)', color: '#9B7BFF' }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-text-primary text-sm font-medium">Correo</div>
                    <div className="text-text-muted text-xs">hola@cristiansalazar.com.mx</div>
                  </div>
                  <ArrowRight size={14} className="ml-auto text-text-faint group-hover:text-accent transition-colors" />
                </a>
              </div>
            </div>

            <div className="glass-card p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Clock size={14} className="text-accent" />
                <span className="text-text-muted text-sm">Respondo en <strong className="text-text-primary">menos de 24h</strong></span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-accent" />
                <span className="text-text-muted text-sm">CDMX · 100% remoto</span>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="md:col-span-3">
            {sent ? (
              <div
                className="rounded-2xl p-10 text-center"
                style={{ background: 'rgba(155,123,255,0.06)', border: '0.5px solid rgba(155,123,255,0.2)' }}
              >
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-text-primary font-semibold text-xl mb-2">¡Mensaje enviado!</h3>
                <p className="text-text-muted text-sm">Se abrió WhatsApp con tu mensaje. Te respondo pronto.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-7 flex flex-col gap-5">
                <div>
                  <label htmlFor="nombre" className="section-label block mb-2">Nombre</label>
                  <input
                    id="nombre" name="nombre" required
                    value={form.nombre} onChange={handleChange}
                    placeholder="Tu nombre"
                    className="w-full bg-transparent rounded-xl px-4 py-3 text-text-primary text-sm placeholder:text-text-faint outline-none transition-all"
                    style={{ border: '0.5px solid #26303F' }}
                    onFocus={e => e.target.style.borderColor = '#9B7BFF'}
                    onBlur={e => e.target.style.borderColor = '#26303F'}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="section-label block mb-2">Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="tu@email.com"
                    className="w-full bg-transparent rounded-xl px-4 py-3 text-text-primary text-sm placeholder:text-text-faint outline-none transition-all"
                    style={{ border: '0.5px solid #26303F' }}
                    onFocus={e => e.target.style.borderColor = '#9B7BFF'}
                    onBlur={e => e.target.style.borderColor = '#26303F'}
                  />
                </div>

                <div>
                  <label htmlFor="servicio" className="section-label block mb-2">¿Qué necesitas?</label>
                  <select
                    id="servicio" name="servicio" required
                    value={form.servicio} onChange={handleChange}
                    className="w-full bg-surface rounded-xl px-4 py-3 text-text-primary text-sm outline-none appearance-none transition-all"
                    style={{ border: '0.5px solid #26303F' }}
                  >
                    <option value="" disabled>Selecciona un servicio</option>
                    {serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="section-label block mb-2">Cuéntame más</label>
                  <textarea
                    id="mensaje" name="mensaje" rows={4} required
                    value={form.mensaje} onChange={handleChange}
                    placeholder="¿Qué proyecto tienes en mente? Mientras más detalles, mejor."
                    className="w-full bg-transparent rounded-xl px-4 py-3 text-text-primary text-sm placeholder:text-text-faint outline-none transition-all resize-none"
                    style={{ border: '0.5px solid #26303F' }}
                    onFocus={e => e.target.style.borderColor = '#9B7BFF'}
                    onBlur={e => e.target.style.borderColor = '#26303F'}
                  />
                </div>

                <button type="submit" className="btn-primary justify-center w-full text-base py-4">
                  Enviar por WhatsApp <ArrowRight size={16} />
                </button>
                <p className="text-text-faint text-xs text-center">
                  El formulario abre WhatsApp con tu mensaje pre-escrito.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
