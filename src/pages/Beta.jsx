import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { total } from '../data/plugins'

const display = { fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '-0.04em' }
const DAWS = ['Logic Pro', 'REAPER', 'Ableton Live', 'Cubase / Nuendo', 'Studio One', 'Pro Tools', 'FL Studio', 'Otro']
const DEDICA = ['Mezcla de música', 'Master', 'Producción musical', 'Post de cine y series', 'Doblaje', 'Podcast', 'Audio en vivo', 'Contenido / YouTube']

const pasos = [
  ['Te registras', 'Con tus datos y el DAW que usas. Toma un minuto.'],
  ['Te llega tu acceso', 'Mientras haya lugares, te llega al momento un correo con tu código y la descarga.'],
  ['Pruebas 30 días', 'Toda la suite completa, sin límites, en tus proyectos reales.'],
  ['Nos cuentas', 'Cada semana, un cuestionario de 3 minutos. Tu opinión decide qué mejoramos.'],
]

export default function Beta() {
  const [d, setD] = useState({ dedica: [] })
  const [estado, setEstado] = useState('')    // '', enviando, listo, error
  const [alta, setAlta] = useState('')        // estado que devolvió el registro: aprobado, espera, pendiente
  const [msg, setMsg] = useState('')
  const cambia = k => e => setD(v => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const alterna = x => setD(v => ({ ...v, dedica: v.dedica.includes(x) ? v.dedica.filter(y => y !== x) : [...v.dedica, x] }))

  async function enviar(e) {
    e.preventDefault()
    setEstado('enviando'); setMsg('')
    try {
      const r = await fetch('/api/beta/registro', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...d, dedica: d.dedica.join(', ') }),
      })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'No se pudo enviar.')
      setEstado('listo'); setAlta(j.yaRegistrado ? '' : j.estado || '')
      setMsg(j.yaRegistrado ? 'Ese correo ya estaba registrado. Si ya te aprobamos, busca nuestro correo (revisa spam).' : '')
    } catch (err) { setEstado('error'); setMsg(err.message) }
  }

  return (
    <main className="pt-24 md:pt-28">
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid lg:grid-cols-[1fr_1.1fr] gap-14">
        <div>
          <p className="section-label mb-5">Beta cerrada · Audiovisual Code</p>
          <h1 className="text-white" style={{ ...display, fontSize: 'clamp(46px,6vw,80px)', lineHeight: 0.92 }}>
            Prueba AVC Suite<br /><span className="serif" style={{ color: '#FF4D2E', letterSpacing: '-0.01em' }}>gratis 30 días</span>
          </h1>
          <p className="text-text-muted text-lg leading-relaxed mt-5 max-w-lg">
            Buscamos ingenieros, productores y editores que usen los {total} plugins en trabajo real y nos digan la verdad.
            Para Mac y Windows, en AU y VST3.
          </p>
          <ol className="mt-10 flex flex-col gap-5">
            {pasos.map(([t, x], i) => (
              <li key={t} className="flex gap-4">
                <span className="font-mono text-sm w-8 h-8 shrink-0 rounded-full flex items-center justify-center" style={{ border: '1px solid #3A4254', color: '#FF4D2E' }}>{i + 1}</span>
                <div><div className="text-text-primary font-semibold">{t}</div><div className="text-text-muted text-sm mt-0.5">{x}</div></div>
              </li>
            ))}
          </ol>
          <Link to="/plugins" className="btn-ghost mt-10">Ver qué plugins incluye</Link>
        </div>

        <div className="panel p-6 md:p-8">
          {estado === 'listo' ? (
            <div className="py-10 text-center">
              <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center" style={{ background: 'rgba(110,231,160,0.12)', color: '#6EE7A0' }}><Check size={28} /></div>
              <h2 className="text-white mt-5" style={{ ...display, fontSize: 40 }}>{alta === 'aprobado' ? '¡Listo, ya estás dentro!' : '¡Listo, ya estás en la lista!'}</h2>
              <p className="text-text-muted mt-3 max-w-sm mx-auto leading-relaxed">
                {msg || (alta === 'aprobado' ? 'Te acabamos de mandar un correo con tu código de activación y el enlace de descarga. Si no lo ves en unos minutos, revisa spam o promociones.' : 'Por ahora se llenaron los lugares de la beta. Quedaste en lista de espera: en cuanto se abra un lugar te llega un correo con tu código y la descarga.')}
              </p>
            </div>
          ) : (
            <form onSubmit={enviar} className="flex flex-col gap-5">
              <h2 className="text-white" style={{ ...display, fontSize: 34 }}>Regístrate</h2>
              <input type="text" name="sitio" value={d.sitio || ''} onChange={cambia('sitio')} className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid sm:grid-cols-2 gap-4">
                <label><span className="etiqueta">Nombre *</span><input required className="campo" value={d.nombre || ''} onChange={cambia('nombre')} placeholder="Tu nombre" /></label>
                <label><span className="etiqueta">Correo *</span><input required type="email" className="campo" value={d.correo || ''} onChange={cambia('correo')} placeholder="tu@correo.com" /></label>
                <label><span className="etiqueta">País</span><input className="campo" value={d.pais || ''} onChange={cambia('pais')} placeholder="México" /></label>
                <label><span className="etiqueta">WhatsApp (opcional)</span><input className="campo" value={d.whatsapp || ''} onChange={cambia('whatsapp')} placeholder="+52 …" /></label>
                <label><span className="etiqueta">DAW principal *</span>
                  <select required className="campo" value={d.daw || ''} onChange={cambia('daw')}>
                    <option value="">Elige uno</option>{DAWS.map(x => <option key={x}>{x}</option>)}
                  </select></label>
                <label><span className="etiqueta">Tu equipo</span>
                  <select className="campo" value={d.sistema || ''} onChange={cambia('sistema')}>
                    <option value="">Elige</option><option>Mac Apple Silicon (M1 en adelante)</option><option>Mac Intel</option><option>Windows</option>
                  </select></label>
              </div>
              <div>
                <span className="etiqueta">¿A qué te dedicas? (elige los que apliquen)</span>
                <div className="flex flex-wrap gap-2">
                  {DEDICA.map(x => (
                    <button type="button" key={x} onClick={() => alterna(x)} className="text-sm px-3 py-1.5 rounded-full transition-colors"
                      style={d.dedica.includes(x) ? { background: 'rgba(238,235,229,0.1)', color: '#EEEBE5', border: '1px solid rgba(238,235,229,0.5)' } : { color: '#9CA5B4', border: '1px solid #3A4254' }}>
                      {x}
                    </button>
                  ))}
                </div>
              </div>
              <label><span className="etiqueta">¿Qué plugins usas hoy para limpieza, mezcla y master?</span>
                <textarea className="campo" rows={3} value={d.plugins_actuales || ''} onChange={cambia('plugins_actuales')} placeholder="Ej.: RX para limpiar, Pro-Q, compresores de UAD…" /></label>
              <label><span className="etiqueta">¿Cómo te enteraste?</span>
                <input className="campo" value={d.como_supo || ''} onChange={cambia('como_supo')} placeholder="Grupo Oídos de Oro, un amigo…" /></label>
              <label className="flex items-start gap-3 text-sm text-text-muted">
                <input type="checkbox" required checked={!!d.acepto} onChange={cambia('acepto')} className="mt-1" />
                <span>Acepto que es una beta: no comparto mi código ni el instalador, y contesto el cuestionario semanal cuando pueda.</span>
              </label>
              {estado === 'error' && <p className="text-sm" style={{ color: '#FF8A65' }}>{msg}</p>}
              <button disabled={estado === 'enviando'} className="btn-primary justify-center">{estado === 'enviando' ? 'Enviando…' : 'Quiero entrar a la beta'}</button>
              <p className="text-xs text-text-muted">Usamos tus datos solo para la beta y para avisarte del lanzamiento. Nada de spam.</p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
