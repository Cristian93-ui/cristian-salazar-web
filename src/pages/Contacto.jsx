import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, Rotulo } from '../components/ui'
import { WHATSAPP, WHATSAPP_VISIBLE, whatsapp } from '../data/sitio'

const opciones = ['Edición o mezcla', 'Master', 'Dirección de doblaje', 'Plugins AVC', 'Sitio web', 'Automatización o IA', 'Podcast', 'Otro']

export default function ContactoPage() {
  const [f, setF] = useState({ nombre: '', servicio: '', mensaje: '' })
  const [enviado, setEnviado] = useState(false)
  const cambia = k => e => setF(v => ({ ...v, [k]: e.target.value }))

  const enviar = e => {
    e.preventDefault()
    const texto = `Hola Cristian, soy ${f.nombre}.${f.servicio ? ` Me interesa: ${f.servicio}.` : ''} ${f.mensaje}`.trim()
    window.open(whatsapp(texto), '_blank')
    setEnviado(true)
  }

  return (
    <main>
      <section className="contenedor pt-36 md:pt-44 pb-24 grid lg:grid-cols-[1fr_1fr] gap-16">
        <div>
          <Reveal><Rotulo n="06">Contacto</Rotulo></Reveal>
          <Reveal delay={0.05}><h1 className="titulo-l mt-6">Cuéntame qué <span className="serif font-normal text-rec">suena</span> mal.</h1></Reveal>
          <Reveal delay={0.1}><p className="text-text-muted text-lg leading-relaxed mt-8 max-w-md">Te respondo en menos de 24 horas. Trabajo desde CDMX con clientes de cualquier lugar.</p></Reveal>
          <Reveal delay={0.15} className="mt-12 border-t border-border-dim">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="fila-indice flex items-center justify-between py-6 px-1">
              <div><p className="rotulo">WhatsApp · lo más rápido</p><p className="font-display font-bold text-3xl tracking-tight mt-2">{WHATSAPP_VISIBLE}</p></div>
              <ArrowUpRight className="flecha text-text-muted" size={26} strokeWidth={1.5} />
            </a>
            <div className="py-6 px-1 border-b border-border-dim">
              <p className="rotulo">Estudio</p><p className="text-text-primary mt-2">CDMX · trabajo remoto en todo el mundo</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="panel p-6 md:p-10 self-start">
          {enviado ? (
            <div className="py-10">
              <h2 className="titulo-s">Se abrió WhatsApp con tu mensaje.</h2>
              <p className="text-text-muted mt-3">Solo dale enviar y te contesto pronto.</p>
              <button onClick={() => setEnviado(false)} className="btn-ghost mt-6">Escribir otro mensaje</button>
            </div>
          ) : (
            <form onSubmit={enviar} className="flex flex-col gap-6">
              <label><span className="etiqueta">Tu nombre</span><input required className="campo" value={f.nombre} onChange={cambia('nombre')} placeholder="¿Cómo te llamas?" /></label>
              <div>
                <span className="etiqueta">¿Qué necesitas?</span>
                <div className="flex flex-wrap gap-2">
                  {opciones.map(o => (
                    <button type="button" key={o} onClick={() => setF(v => ({ ...v, servicio: v.servicio === o ? '' : o }))} className="chip transition-colors"
                      style={f.servicio === o ? { background: '#EEEBE5', color: '#151922', borderColor: '#EEEBE5' } : undefined}>{o}</button>
                  ))}
                </div>
              </div>
              <label><span className="etiqueta">Cuéntame del proyecto</span><textarea required rows={5} className="campo resize-none" value={f.mensaje} onChange={cambia('mensaje')} placeholder="Qué es, para cuándo y cualquier detalle que ayude." /></label>
              <button className="btn-rec justify-center">Enviar por WhatsApp <ArrowRight size={16} /></button>
            </form>
          )}
        </Reveal>
      </section>
    </main>
  )
}
