import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Monitor, Workflow, Mail, Bot, ExternalLink, Check, Send, MessageCircle, ShoppingCart, Users, Zap } from 'lucide-react'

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

// ── UI Simulada: Gmail Automation ──
function GmailFlow() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % 4), 1800)
    return () => clearInterval(t)
  }, [])

  const emails = [
    { from: 'cliente@empresa.com', subject: 'Consulta sobre precios', time: '10:24', tag: 'Lead', tagColor: '#9B7BFF' },
    { from: 'info@proveedor.mx',   subject: 'Factura #4521 adjunta',  time: '09:15', tag: 'Factura', tagColor: '#4FD8E8' },
    { from: 'soporte@saas.io',     subject: 'Tu suscripción expira',  time: '08:50', tag: 'Alerta', tagColor: '#F59E0B' },
  ]

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '0.5px solid #26303F', background: '#0B0F17' }}>
      {/* Browser bar */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ background: '#111722', borderBottom: '0.5px solid #1E2730' }}>
        <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
        <span className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
        <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
        <div className="flex-1 mx-3 rounded-md px-3 py-1 text-xs font-mono text-text-faint" style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid #1E2730' }}>
          mail.google.com
        </div>
      </div>
      {/* Inbox */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-text-muted text-xs font-mono">BANDEJA DE ENTRADA</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
            <span className="text-xs text-accent font-mono">n8n activo</span>
          </div>
        </div>
        {emails.map((e, i) => (
          <div key={i} className={`flex items-start gap-3 p-3 rounded-lg mb-2 transition-all duration-500 ${step === i ? 'ring-1' : ''}`}
            style={{
              background: step === i ? 'rgba(155,123,255,0.06)' : 'rgba(255,255,255,0.02)',
              ringColor: '#9B7BFF',
              border: `0.5px solid ${step === i ? 'rgba(155,123,255,0.3)' : '#1E2730'}`,
            }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: 'rgba(155,123,255,0.15)', color: '#B8A2FF' }}>
              {e.from[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-text-primary text-xs font-medium truncate">{e.from}</span>
                <span className="text-text-faint text-xs ml-2 shrink-0">{e.time}</span>
              </div>
              <div className="text-text-muted text-xs truncate">{e.subject}</div>
            </div>
            <span className="badge text-xs shrink-0 px-2 py-1"
              style={{ background: e.tagColor + '18', color: e.tagColor, fontSize: 9 }}>{e.tag}</span>
          </div>
        ))}
        {/* Respuesta automática */}
        {step >= 2 && (
          <div className="mt-3 p-3 rounded-lg" style={{ background: 'rgba(155,123,255,0.06)', border: '0.5px solid rgba(155,123,255,0.2)' }}>
            <div className="flex items-center gap-2 mb-2">
              <Zap size={12} style={{ color: '#9B7BFF' }} />
              <span className="text-xs font-mono" style={{ color: '#9B7BFF' }}>n8n — respuesta automática enviada</span>
            </div>
            <p className="text-text-muted text-xs">Hola, gracias por contactarnos. En breve un asesor te dará seguimiento...</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── UI Simulada: WhatsApp Bot ──
function WhatsAppFlow() {
  const [msgs, setMsgs] = useState(3)
  useEffect(() => {
    const t = setInterval(() => setMsgs(m => m < 7 ? m + 1 : 3), 1600)
    return () => clearInterval(t)
  }, [])

  const conversation = [
    { from: 'user',  text: 'Hola! Quisiera info sobre sus precios 👋', time: '14:32' },
    { from: 'bot',   text: '¡Hola! Soy el asistente de EmpresaXYZ. ¿Qué te interesa conocer? 1️⃣ Planes  2️⃣ Servicios  3️⃣ Hablar con asesor', time: '14:32' },
    { from: 'user',  text: '1', time: '14:33' },
    { from: 'bot',   text: '✅ Tenemos 3 planes: Básico $299/mes, Pro $599/mes, Empresa personalizado. ¿Te mando la comparativa?', time: '14:33' },
    { from: 'user',  text: 'Sí por favor', time: '14:34' },
    { from: 'bot',   text: '📄 Comparativa enviada. ¿Quieres agendar una demo gratuita?', time: '14:34' },
    { from: 'user',  text: '¡Sí me interesa!', time: '14:35' },
  ]

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '0.5px solid #26303F', background: '#0B0F17' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3" style={{ background: '#111722', borderBottom: '0.5px solid #1E2730' }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#25D366' }}>
          <MessageCircle size={14} color="white" />
        </div>
        <div>
          <div className="text-text-primary text-sm font-medium">EmpresaXYZ Bot</div>
          <div className="text-xs flex items-center gap-1" style={{ color: '#25D366' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse-dot inline-block" />
            en línea · con IA
          </div>
        </div>
        <div className="ml-auto badge text-xs" style={{ background: 'rgba(37,211,102,0.1)', color: '#25D366' }}>n8n</div>
      </div>
      {/* Mensajes */}
      <div className="p-4 space-y-2" style={{ minHeight: 220 }}>
        {conversation.slice(0, msgs).map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className="max-w-[80%] px-3 py-2 rounded-2xl text-xs leading-relaxed"
              style={{
                background: m.from === 'user' ? '#25D366' : 'rgba(255,255,255,0.06)',
                color: m.from === 'user' ? 'white' : '#E6EDF3',
                borderRadius: m.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              }}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── UI Simulada: CRM Pipeline ──
function CRMFlow() {
  const [active, setActive] = useState(1)
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % 4), 2000)
    return () => clearInterval(t)
  }, [])

  const stages = [
    { label: 'Nuevo lead', count: 5, color: '#8693A1' },
    { label: 'Calificado', count: 3, color: '#9B7BFF' },
    { label: 'Propuesta', count: 2, color: '#4FD8E8' },
    { label: 'Cerrado',   count: 4, color: '#22C55E' },
  ]
  const leads = ['Ana García', 'Tech Solutions', 'Startup MX', 'Carlos López', 'Diseño Pro']

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '0.5px solid #26303F', background: '#0B0F17' }}>
      <div className="flex items-center justify-between px-4 py-3" style={{ background: '#111722', borderBottom: '0.5px solid #1E2730' }}>
        <span className="text-text-muted text-xs font-mono">CRM PIPELINE</span>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
          <span className="text-xs text-accent font-mono">auto-actualizado</span>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {stages.map((s, i) => (
            <div key={i} className={`rounded-lg p-2 text-center transition-all duration-500 ${active === i ? 'ring-1' : ''}`}
              style={{ background: active === i ? s.color + '18' : 'rgba(255,255,255,0.02)', border: `0.5px solid ${active === i ? s.color + '50' : '#1E2730'}` }}>
              <div className="font-mono font-bold text-lg" style={{ color: s.color }}>{s.count}</div>
              <div className="text-text-faint text-xs mt-0.5 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
        {/* Kanban mini */}
        <div className="space-y-1.5">
          {leads.slice(0, 4).map((name, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.025)', border: '0.5px solid #1E2730' }}>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: stages[i % 4].color + '25', color: stages[i % 4].color }}>
                  {name[0]}
                </div>
                <span className="text-text-muted text-xs">{name}</span>
              </div>
              <span className="badge text-xs px-2 py-0.5" style={{ fontSize: 9, background: stages[i % 4].color + '18', color: stages[i % 4].color }}>
                {stages[i % 4].label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 p-2 rounded-lg"
          style={{ background: 'rgba(34,197,94,0.06)', border: '0.5px solid rgba(34,197,94,0.2)' }}>
          <Check size={12} style={{ color: '#22C55E' }} />
          <span className="text-xs font-mono" style={{ color: '#22C55E' }}>n8n notificó al equipo por Slack</span>
        </div>
      </div>
    </div>
  )
}

// ── UI Simulada: E-commerce recovery ──
function EcommerceFlow() {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 5), 1500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '0.5px solid #26303F', background: '#0B0F17' }}>
      <div className="flex items-center justify-between px-4 py-3" style={{ background: '#111722', borderBottom: '0.5px solid #1E2730' }}>
        <span className="text-text-muted text-xs font-mono">CARRITO ABANDONADO · RECOVERY</span>
        <span className="badge text-xs" style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B', fontSize: 9 }}>automático</span>
      </div>
      <div className="p-4">
        {/* Evento disparador */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B' }}>
            <ShoppingCart size={14} />
          </div>
          <div>
            <div className="text-text-primary text-xs font-medium mb-0.5">Carrito abandonado detectado</div>
            <div className="text-text-faint text-xs">usuario@ejemplo.com · $1,250 MXN · hace 30 min</div>
          </div>
        </div>
        {/* Flujo de acciones */}
        {[
          { label: '+30 min → Email recordatorio enviado', color: '#F59E0B', done: phase >= 1 },
          { label: '+2h → WhatsApp con descuento 10%',   color: '#25D366', done: phase >= 2 },
          { label: '+24h → Email final: "últimas unidades"', color: '#4FD8E8', done: phase >= 3 },
          { label: '✅ Compra completada — flujo cerrado', color: '#22C55E', done: phase >= 4 },
        ].map((a, i) => (
          <div key={i} className="flex items-center gap-3 mb-2">
            <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-all duration-500"
              style={{ background: a.done ? a.color + '25' : 'rgba(255,255,255,0.04)', border: `1px solid ${a.done ? a.color : '#26303F'}` }}>
              {a.done && <Check size={8} style={{ color: a.color }} />}
            </div>
            <span className="text-xs transition-colors duration-500"
              style={{ color: a.done ? '#E6EDF3' : '#3A4656' }}>
              {a.label}
            </span>
          </div>
        ))}
        <div className="mt-3 p-2 rounded-lg text-center" style={{ background: 'rgba(34,197,94,0.06)', border: '0.5px solid rgba(34,197,94,0.15)' }}>
          <span className="font-mono font-bold text-sm" style={{ color: '#22C55E' }}>+$1,250 MXN recuperados</span>
        </div>
      </div>
    </div>
  )
}

const automations = [
  { icon: <Mail size={20} />,          title: 'Respuestas automáticas de email', sub: 'Gmail + n8n', ui: <GmailFlow />,      color: '#9B7BFF', desc: 'Clasifica, etiqueta y responde correos automáticamente según el remitente y asunto. Ideal para soporte y consultas.' },
  { icon: <MessageCircle size={20} />, title: 'Bot de ventas en WhatsApp',       sub: 'WhatsApp + IA', ui: <WhatsAppFlow />, color: '#25D366', desc: 'Responde consultas, califica prospectos y agenda citas en WhatsApp 24/7. Sin operador humano para las consultas frecuentes.' },
  { icon: <Users size={20} />,         title: 'CRM con seguimiento automático',  sub: 'n8n + Notion', ui: <CRMFlow />,      color: '#4FD8E8', desc: 'Mueve leads entre etapas, notifica al equipo por Slack/email y registra cada interacción en tu CRM automáticamente.' },
  { icon: <ShoppingCart size={20} />,  title: 'Recovery de carritos abandonados',sub: 'Tienda + n8n',  ui: <EcommerceFlow />,color: '#F59E0B', desc: 'Detecta abandonos, envía recordatorios por email y WhatsApp con descuento progresivo. Recupera entre 15-30% de ventas perdidas.' },
]

const services = [
  { icon: <Monitor size={22} />,  title: 'Landing Pages',           desc: 'Sitios web a medida, rápidos y diseñados para convertir. Sin plantillas reutilizadas. Entrega en 5–10 días.', tags: ['React', 'Vite', 'Tailwind', 'Cloudflare'] },
  { icon: <Workflow size={22} />, title: 'Automatizaciones n8n',    desc: 'Flujos que capturan leads, califican prospectos y notifican en WhatsApp, correo o Sheets. Sin intervención manual.', tags: ['n8n', 'Webhook', 'WhatsApp', 'CRM'] },
  { icon: <Bot size={22} />,      title: 'IA Aplicada al Negocio',  desc: 'Integración de LLMs (Claude, GPT) en tus flujos. Respuestas automáticas, clasificación de leads, contenido.', tags: ['Claude API', 'OpenAI', 'n8n', 'LLMs'] },
  { icon: <Mail size={22} />,     title: 'Correo Profesional',      desc: 'Configuración de correo con tu dominio en menos de 24 horas. hola@tunegocio.mx en lugar de un gmail genérico.', tags: ['Google Workspace', 'Cloudflare', 'DNS'] },
]

const projects = [
  { title: 'Loyal Transportation', type: 'Landing Page',       url: 'https://loyal-transportation.com', desc: 'Sitio dark cinematic para transporte ejecutivo de lujo en CDMX.', tags: ['React', 'Cloudflare Workers'], color: '#9B7BFF' },
  { title: 'Manu Moreno',          type: 'Plataforma educativa',url: 'https://manumoreno.mx',             desc: 'Plataforma de cursos del compositor ganador del Latin Grammy Manu Moreno.', tags: ['React', 'Vite', 'Supabase'],  color: '#4FD8E8' },
  { title: 'Orden Seguridad Privada', type: 'Sitio corporativo', url: null,                              desc: 'Sitio corporativo para empresa de seguridad privada. Entrega en 7 días.', tags: ['React', 'Vite', 'shadcn/ui'],  color: '#F59E0B' },
]

function AutoCard({ a, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal glass-card overflow-hidden" style={{ transitionDelay: `${i * 0.1}s` }}>
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: a.color + '18', color: a.color }}>
            {a.icon}
          </div>
          <div>
            <div className="text-text-primary font-semibold text-sm">{a.title}</div>
            <div className="text-text-faint text-xs font-mono">{a.sub}</div>
          </div>
        </div>
        <p className="text-text-muted text-xs leading-relaxed mb-4">{a.desc}</p>
      </div>
      <div className="px-4 pb-4">{a.ui}</div>
    </div>
  )
}

function ServiceCard({ s, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal glass-card p-7 reveal-d${(i % 2) + 1}`}>
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(155,123,255,0.1)', color: '#9B7BFF' }}>
        {s.icon}
      </div>
      <h3 className="text-text-primary font-semibold text-lg mb-2">{s.title}</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
      <div className="flex flex-wrap gap-2">
        {s.tags.map(t => <span key={t} className="badge text-xs">{t}</span>)}
      </div>
    </div>
  )
}

function ProjectCard({ p, i }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal glass-card p-6 flex flex-col gap-4 reveal-d${i + 1}`}>
      <div className="flex items-start justify-between">
        <span className="badge text-xs" style={{ color: p.color, background: p.color + '18' }}>{p.type}</span>
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer" className="text-text-faint hover:text-text-primary transition-colors p-1">
            <ExternalLink size={14} />
          </a>
        )}
      </div>
      <div className="h-28 rounded-xl flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${p.color}0D 0%, rgba(7,9,14,0.8) 100%)`, border: `0.5px dashed ${p.color}30` }}>
        <span className="font-mono text-xs" style={{ color: p.color + '60' }}>{p.title}</span>
      </div>
      <div>
        <h3 className="text-text-primary font-semibold">{p.title}</h3>
        <p className="text-text-muted text-sm mt-1 leading-relaxed">{p.desc}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {p.tags.map(t => <span key={t} className="badge-muted badge text-xs">{t}</span>)}
      </div>
    </div>
  )
}

const stack = ['React', 'Vite', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js', 'n8n', 'Supabase', 'Cloudflare Workers', 'Vercel', 'Claude API', 'OpenAI', 'Stripe', 'shadcn/ui', 'GSAP']

export default function DigitalPage() {
  const heroRef    = useReveal()
  const autoRef    = useReveal()
  const projRef    = useReveal()
  const stackRef   = useReveal()
  const ctaRef     = useReveal()

  return (
    <main className="pt-[68px] overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 80% 50%, rgba(155,123,255,0.09) 0%, transparent 60%)' }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <div ref={heroRef} className="reveal max-w-3xl">
            <div className="badge mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
              02 · Web & Automatización con IA
            </div>
            <h1 style={{
              fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
              fontSize: 'clamp(56px, 9vw, 110px)',
              lineHeight: 0.92, color: 'white',
            }}>
              Sitios que <span className="text-grad">trabajan solos</span>
            </h1>
            <p className="text-text-muted text-lg leading-relaxed mt-6 max-w-xl">
              Landing pages de alta conversión + automatizaciones n8n que capturan leads, responden clientes y cierran ventas sin intervención manual.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="https://wa.me/5215500000000" target="_blank" rel="noreferrer" className="btn-primary">
                Cotizar proyecto <ArrowRight size={16} />
              </a>
              <a href="#automatizaciones" className="btn-secondary">Ver flujos de IA</a>
            </div>
          </div>
        </div>
      </section>

      <div className="divider mx-6" />

      {/* ── SERVICIOS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div ref={autoRef} className="reveal mb-14">
          <p className="section-label mb-3">Servicios</p>
          <h2 style={{ fontFamily: "'Barlow Condensed',Impact,sans-serif", fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white' }}>
            De la idea al <span className="text-grad">sistema funcionando</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
        </div>
      </section>

      {/* ── AUTOMATIZACIONES ── */}
      <section id="automatizaciones" style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div ref={projRef} className="reveal text-center mb-14">
            <p className="section-label mb-3">Casos de uso reales</p>
            <h2 style={{ fontFamily: "'Barlow Condensed',Impact,sans-serif", fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white' }}>
              Automatizaciones que <span className="text-grad">ya funcionan</span>
            </h2>
            <p className="text-text-muted mt-4 max-w-lg mx-auto text-sm leading-relaxed">
              Estas son implementaciones reales que construyo para negocios. Cada flujo se adapta a tu proceso y tus herramientas existentes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {automations.map((a, i) => <AutoCard key={a.title} a={a} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── PROYECTOS ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div ref={stackRef} className="reveal mb-14">
            <p className="section-label mb-3">Portfolio</p>
            <h2 style={{ fontFamily: "'Barlow Condensed',Impact,sans-serif", fontSize: 'clamp(32px,4.5vw,56px)', lineHeight: 1, color: 'white' }}>
              Proyectos <span className="text-grad">entregados</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── STACK ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p className="section-label mb-8 text-center">Stack tecnológico</p>
          <div className="flex flex-wrap justify-center gap-3">
            {stack.map(s => <span key={s} className="badge-muted badge text-sm px-4 py-2">{s}</span>)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ borderTop: '0.5px solid #1E2730' }}>
        <div ref={ctaRef} className="reveal max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-white mb-6" style={{
            fontFamily: "'Barlow Condensed',Impact,sans-serif",
            fontSize: 'clamp(36px,6vw,72px)', lineHeight: 0.95
          }}>
            ¿Tu negocio necesita <span className="text-grad">presencia digital</span>?
          </h2>
          <p className="text-text-muted max-w-md mx-auto mb-10 leading-relaxed">
            Landing page + automatización en un solo paquete. Entrega en 5–10 días.
          </p>
          <a href="https://wa.me/5215500000000" target="_blank" rel="noreferrer"
            className="btn-primary text-lg px-8 py-4">
            Agendar llamada <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  )
}
