import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, Rotulo, CabeceraPagina } from '../components/ui'
import { proyectos, whatsapp } from '../data/sitio'

const servicios = [
  { t: 'Sitios y landing pages', d: 'A medida, rápidos y pensados para convertir. Sin plantillas recicladas. Entrega en 5 a 10 días.' },
  { t: 'Automatizaciones con n8n', d: 'Flujos que capturan clientes, los califican y te avisan por WhatsApp, correo o una hoja de cálculo, sin trabajo manual.' },
  { t: 'IA aplicada a tu negocio', d: 'Asistentes con Claude o GPT que responden, clasifican y redactan dentro de tus herramientas de siempre.' },
  { t: 'Correo con tu dominio', d: 'hola@tunegocio.mx en lugar de un Gmail genérico, configurado en menos de 24 horas.' },
]

const flujos = [
  { t: 'Respuestas de correo', via: 'Gmail + n8n', pasos: ['Llega un correo', 'Se clasifica por tema', 'Respuesta automática', 'Aviso al equipo'] },
  { t: 'Ventas por WhatsApp', via: 'WhatsApp + IA', pasos: ['Cliente escribe', 'El asistente pregunta', 'Califica el interés', 'Agenda la cita'] },
  { t: 'Seguimiento de clientes', via: 'n8n + Notion', pasos: ['Nuevo contacto', 'Etapa en el CRM', 'Recordatorio', 'Aviso por Slack'] },
  { t: 'Carritos abandonados', via: 'Tienda + n8n', pasos: ['Carrito sin pagar', '+30 min correo', '+2 h WhatsApp', 'Venta recuperada'] },
]

const stack = ['React', 'Vite', 'Next.js', 'Tailwind', 'Cloudflare', 'Supabase', 'Stripe', 'n8n', 'Claude', 'OpenAI', 'Node.js', 'TypeScript']

export default function DigitalPage() {
  const web = proyectos.filter(p => p.mundo === 'Web')
  return (
    <main>
      <CabeceraPagina n="03" rotulo="Web e IA" titulo={<>Sitios y sistemas que <span className="serif font-normal text-violet">trabajan</span> solos.</>}
        bajada="Hago sitios rápidos y automatizaciones con IA para que tu negocio responda, venda y dé seguimiento sin que estés pegado al teléfono.">
        <a href={whatsapp('Hola Cristian, me interesa un sitio o una automatización.')} target="_blank" rel="noreferrer" className="btn-rec">Platiquemos tu proyecto <ArrowRight size={16} /></a>
      </CabeceraPagina>

      <section className="contenedor pb-24 md:pb-32">
        <div className="grid md:grid-cols-2 border-t border-border-dim">
          {servicios.map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 0.06} className={`py-10 border-b border-border-dim ${i % 2 ? 'md:pl-10 md:border-l' : 'md:pr-10'}`}>
              <span className="font-mono text-xs text-text-faint">0{i + 1}</span>
              <h2 className="titulo-s mt-3">{s.t}</h2>
              <p className="text-text-muted leading-relaxed mt-4 max-w-md">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border-dim bg-surface/40">
        <div className="contenedor py-24 md:py-32">
          <Reveal><Rotulo n="A">Automatizaciones</Rotulo></Reveal>
          <Reveal delay={0.05}><h2 className="titulo-m mt-6 max-w-2xl">Cuatro flujos que ya funcionan en negocios reales.</h2></Reveal>
          <div className="grid md:grid-cols-2 gap-4 mt-12">
            {flujos.map((f, i) => (
              <Reveal key={f.t} delay={(i % 2) * 0.06} className="panel p-6 md:p-8">
                <div className="flex justify-between gap-4 items-baseline">
                  <h3 className="font-display font-bold text-2xl tracking-tight">{f.t}</h3>
                  <span className="font-mono text-[11px] text-text-muted shrink-0">{f.via}</span>
                </div>
                <ol className="mt-8 grid grid-cols-4 gap-2">
                  {f.pasos.map((p, j) => (
                    <li key={p} className="relative">
                      <div className="flex items-center">
                        <span className={`w-3 h-3 rounded-full border ${j === f.pasos.length - 1 ? 'bg-rec border-rec' : 'border-text-muted'}`} />
                        {j < f.pasos.length - 1 && <span className="flex-1 h-px bg-border-base ml-1" />}
                      </div>
                      <p className="text-xs text-text-muted mt-3 leading-snug pr-2">{p}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contenedor py-24 md:py-32">
        <Reveal><Rotulo n="B">Sitios entregados</Rotulo></Reveal>
        <div className="mt-10">
          {web.map((p, i) => {
            const fila = (
              <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1.1fr_1fr_120px_auto] gap-x-6 gap-y-2 items-center py-7">
                <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight">{p.titulo}</h3>
                <p className="text-text-muted hidden md:block">{p.desc}</p>
                <span className="font-mono text-xs text-text-faint hidden md:block">{p.anio}</span>
                {p.url ? <ArrowUpRight className="flecha text-text-muted" size={26} strokeWidth={1.5} /> : <span className="font-mono text-[10px] text-text-faint">PRIVADO</span>}
                <p className="text-text-muted text-sm md:hidden col-span-2">{p.desc}</p>
              </div>
            )
            return (
              <Reveal key={p.titulo} delay={i * 0.04}>
                {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="fila-indice block px-1 md:px-3">{fila}</a> : <div className="fila-indice px-1 md:px-3">{fila}</div>}
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="contenedor pb-24">
        <Reveal><Rotulo n="C">Con qué trabajo</Rotulo></Reveal>
        <Reveal delay={0.05} className="flex flex-wrap gap-2 mt-8">{stack.map(s => <span key={s} className="chip">{s}</span>)}</Reveal>
      </section>
    </main>
  )
}
