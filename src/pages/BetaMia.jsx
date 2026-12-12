import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Download, Copy, Check } from 'lucide-react'
import { categorias, todos } from '../data/plugins'

const display = { fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '-0.04em' }
// Plugin a fondo de cada semana (se repite si la beta dura más).
const FOCO = ['prismacalma', 'prismaeq', 'prismaclasico', 'prismareverb', 'prismaloudness', 'prismaaria']
const nombre = id => todos.find(p => p.id === id)?.nombre || id

function Estrellas({ valor, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button type="button" key={n} onClick={() => onChange(n)} className="w-7 h-7 rounded text-xs font-mono"
          style={n <= (valor || 0) ? { background: '#EEEBE5', color: '#151922' } : { border: '1px solid #3A4254', color: '#9CA5B4' }}>{n}</button>
      ))}
    </div>
  )
}

function Opciones({ opciones, valor, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {opciones.map(o => (
        <button type="button" key={o} onClick={() => onChange(o)} className="text-sm px-3 py-1.5 rounded-full"
          style={valor === o ? { background: 'rgba(238,235,229,0.1)', color: '#EEEBE5', border: '1px solid rgba(238,235,229,0.5)' } : { color: '#9CA5B4', border: '1px solid #3A4254' }}>{o}</button>
      ))}
    </div>
  )
}

function Cuestionario({ token, semana, contestada }) {
  const foco = FOCO[(semana - 1) % FOCO.length]
  const cierre = semana >= 4
  const [r, setR] = useState({ usados: [], calif: {} })
  const [estado, setEstado] = useState(contestada ? 'listo' : '')
  const pon = (k, v) => setR(x => ({ ...x, [k]: v }))
  const usa = id => setR(x => ({ ...x, usados: x.usados.includes(id) ? x.usados.filter(y => y !== id) : [...x.usados, id] }))
  const califica = (id, k, v) => setR(x => ({ ...x, calif: { ...x.calif, [id]: { ...(x.calif[id] || {}), [k]: v } } }))

  async function enviar(e) {
    e.preventDefault(); setEstado('enviando')
    const res = await fetch('/api/beta/semana?t=' + token, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...r, foco }) })
    setEstado(res.ok ? 'listo' : 'error')
  }

  if (estado === 'listo') return (
    <div className="panel p-6">
      <div className="text-text-primary font-semibold">Gracias, ya tenemos tu cuestionario de la semana {semana}.</div>
      <p className="text-text-muted text-sm mt-1">El próximo lunes se abre el siguiente. Si quieres corregir algo, <button className="underline" onClick={() => setEstado('')}>vuelve a llenarlo</button>.</p>
    </div>
  )

  return (
    <form onSubmit={enviar} className="panel p-6 md:p-8 flex flex-col gap-8">
      <div>
        <p className="section-label">Semana {semana} · 3 minutos</p>
        <h2 className="text-white mt-1" style={{ ...display, fontSize: 36 }}>¿Cómo te fue esta semana?</h2>
      </div>

      <div>
        <span className="etiqueta">1. ¿Qué plugins usaste esta semana?</span>
        <div className="flex flex-col gap-3">
          {categorias.map(c => (
            <div key={c.nombre}>
              <div className="text-xs mb-1.5" style={{ color: c.color }}>{c.nombre}</div>
              <div className="flex flex-wrap gap-2">
                {c.plugins.map(p => (
                  <button type="button" key={p.id} onClick={() => usa(p.id)} className="text-sm px-3 py-1.5 rounded-full"
                    style={r.usados.includes(p.id) ? { background: 'rgba(238,235,229,0.1)', color: '#EEEBE5', border: '1px solid rgba(238,235,229,0.5)' } : { color: '#9CA5B4', border: '1px solid #3A4254' }}>{p.nombre}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {r.usados.length > 0 && (
        <div>
          <span className="etiqueta">2. Califica de 1 a 5 los que usaste</span>
          <div className="flex flex-col divide-y" style={{ borderColor: '#2A3140' }}>
            {r.usados.map(id => (
              <div key={id} className="py-3 grid md:grid-cols-[1fr_auto_auto_auto] gap-3 md:items-center" style={{ borderColor: '#2A3140' }}>
                <div className="text-text-primary">{nombre(id)}</div>
                {[['sonido', 'Sonido'], ['facil', 'Facilidad'], ['cpu', 'Consumo (5 = ligero)']].map(([k, t]) => (
                  <div key={k}><div className="text-[11px] text-text-muted mb-1">{t}</div><Estrellas valor={r.calif[id]?.[k]} onChange={v => califica(id, k, v)} /></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <span className="etiqueta">3. ¿Algo falló?</span>
        <Opciones opciones={['Todo bien', 'Se cerró el DAW', 'Se trabó o se puso lento', 'Sonó raro', 'Otra cosa']} valor={r.fallo} onChange={v => pon('fallo', v)} />
        {r.fallo && r.fallo !== 'Todo bien' && (
          <textarea className="campo mt-3" rows={3} placeholder="¿Qué plugin, qué estabas haciendo y en qué DAW/versión?" value={r.fallo_detalle || ''} onChange={e => pon('fallo_detalle', e.target.value)} />
        )}
      </div>

      <div>
        <span className="etiqueta">4. El de la semana: {nombre(foco)}</span>
        <div className="flex flex-col gap-3">
          <Opciones opciones={['Mejor que lo que uso', 'Igual', 'Peor', 'No lo probé']} valor={r.foco_compara} onChange={v => pon('foco_compara', v)} />
          <Opciones opciones={['Lo usaría en un trabajo pagado', 'Tal vez', 'Todavía no']} valor={r.foco_pagado} onChange={v => pon('foco_pagado', v)} />
          <textarea className="campo" rows={2} placeholder="¿Qué le falta o qué le sobra?" value={r.foco_falta || ''} onChange={e => pon('foco_falta', e.target.value)} />
        </div>
      </div>

      <div>
        <span className="etiqueta">5. ¿Los nombres te dicen para qué sirve cada plugin?</span>
        <Opciones opciones={['Sí, todos', 'Casi todos', 'Varios no']} valor={r.nombres} onChange={v => pon('nombres', v)} />
        {r.nombres && r.nombres !== 'Sí, todos' && (
          <input className="campo mt-3" placeholder="¿Cuál no se entiende y cómo lo llamarías?" value={r.nombres_detalle || ''} onChange={e => pon('nombres_detalle', e.target.value)} />
        )}
      </div>

      <label><span className="etiqueta">6. Una cosa que cambiarías</span>
        <textarea className="campo" rows={2} value={r.cambio || ''} onChange={e => pon('cambio', e.target.value)} /></label>

      {cierre && (
        <div className="flex flex-col gap-4 pt-2" style={{ borderTop: '1px solid #2A3140' }}>
          <p className="section-label pt-4">Para cerrar la beta</p>
          <label><span className="etiqueta">¿Cuáles comprarías?</span>
            <input className="campo" value={r.compraria || ''} onChange={e => pon('compraria', e.target.value)} placeholder="Ej.: Reducción de ruido, EQ, Loudness" /></label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label><span className="etiqueta">¿Cuánto pagarías por uno suelto? (USD)</span><input className="campo" inputMode="decimal" value={r.precio_uno || ''} onChange={e => pon('precio_uno', e.target.value)} /></label>
            <label><span className="etiqueta">¿Y por toda la suite? (USD)</span><input className="campo" inputMode="decimal" value={r.precio_suite || ''} onChange={e => pon('precio_suite', e.target.value)} /></label>
          </div>
          <div><span className="etiqueta">Del 0 al 10, ¿qué tanto se lo recomendarías a un colega?</span>
            <div className="flex flex-wrap gap-1">
              {[...Array(11).keys()].map(n => (
                <button type="button" key={n} onClick={() => pon('recomienda', n)} className="w-8 h-8 rounded text-xs font-mono"
                  style={r.recomienda === n ? { background: '#EEEBE5', color: '#151922' } : { border: '1px solid #3A4254', color: '#9CA5B4' }}>{n}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {estado === 'error' && <p className="text-sm" style={{ color: '#FF8A65' }}>No se pudo enviar. Intenta otra vez.</p>}
      <button disabled={estado === 'enviando'} className="btn-primary justify-center">{estado === 'enviando' ? 'Enviando…' : 'Enviar cuestionario'}</button>
    </form>
  )
}

export default function BetaMia() {
  const [params] = useSearchParams()
  const t = params.get('t') || ''
  const [yo, setYo] = useState(null)
  const [err, setErr] = useState('')
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    fetch('/api/beta/yo?t=' + encodeURIComponent(t)).then(r => r.json().then(j => (r.ok ? setYo(j) : setErr(j.error))))
      .catch(() => setErr('No pudimos cargar tu información.'))
  }, [t])

  const copiar = () => { navigator.clipboard.writeText(yo.clave); setCopiado(true); setTimeout(() => setCopiado(false), 2000) }

  return (
    <main className="pt-24 md:pt-28">
      <section className="max-w-4xl mx-auto px-6 pt-14 pb-24 flex flex-col gap-8">
        {err && <div className="panel p-8 text-center"><p className="text-text-primary">{err}</p><Link to="/beta" className="btn-ghost mt-5">Ir al registro</Link></div>}
        {!yo && !err && <p className="text-text-muted">Cargando…</p>}
        {yo && (
          <>
            <div>
              <p className="section-label mb-2">Beta de AVC Suite</p>
              <h1 className="text-white" style={{ ...display, fontSize: 'clamp(40px,5vw,64px)', lineHeight: 0.95 }}>Hola, {yo.nombre.split(' ')[0]}</h1>
            </div>
            {yo.estado !== 'aprobado' ? (
              <div className="panel p-6 text-text-muted">
                {yo.estado === 'rechazado' ? 'Esta vez no pudimos incluirte en la beta. Te avisamos cuando abramos más lugares.' : 'Estás en lista de espera. Te avisamos por correo en cuanto se abra un lugar.'}
              </div>
            ) : yo.vencido ? (
              <div className="panel p-6 text-text-muted">Tu beta terminó el {yo.vence}. ¡Gracias por probar AVC Suite! Te avisamos del lanzamiento.</div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="panel p-6 flex flex-col gap-4">
                    <div className="text-text-primary font-semibold">1. Descarga e instala</div>
                    <p className="text-text-muted text-sm leading-relaxed">Un solo instalador con toda la suite, con su LÉEME y la guía de los plugins. Como la beta todavía no lleva firma, la primera vez sale un aviso:</p>
                    <ul className="text-text-muted text-sm leading-relaxed list-disc pl-5 flex flex-col gap-1">
                      <li><span className="text-text-primary">Mac:</span> Ajustes del Sistema → Privacidad y seguridad → «Abrir de todos modos».</li>
                      <li><span className="text-text-primary">Windows:</span> en «Windows protegió su PC», toca «Más información» → «Ejecutar de todas formas».</li>
                      <li><span className="text-text-primary">Pro Tools:</span> próximamente. Mientras tanto usa cualquier otro programa.</li>
                    </ul>
                    <a href={'/api/beta/descarga?t=' + encodeURIComponent(t)} className="btn-primary justify-center"><Download size={16} /> Descargar para Mac</a>
                    {yo.archivoWin && <a href={'/api/beta/descarga?so=win&t=' + encodeURIComponent(t)} className="btn-secondary justify-center"><Download size={16} /> Descargar para Windows</a>}
                    <a href="/guia-plugins-avc.pdf" target="_blank" rel="noopener" className="text-sm text-text-muted hover:text-text-primary underline underline-offset-4 text-center">Guía de los plugins (PDF)</a>
                  </div>
                  <div className="panel p-6 flex flex-col gap-4">
                    <div className="text-text-primary font-semibold">2. Activa con tu código</div>
                    <p className="text-text-muted text-sm leading-relaxed">Abre cualquier plugin AVC, toca la etiqueta de abajo a la derecha y usa «Pegar y activar». Vale para toda la suite hasta el <span className="text-text-primary">{yo.vence}</span>.</p>
                    <button onClick={copiar} className="btn-secondary justify-center">{copiado ? <><Check size={16} /> Copiado</> : <><Copy size={16} /> Copiar mi código</>}</button>
                  </div>
                </div>
                {yo.semana > 0 && <Cuestionario token={t} semana={yo.semana} contestada={yo.contestada} />}
              </>
            )}
            <p className="text-xs text-text-muted">Este enlace es personal: no lo compartas.</p>
          </>
        )}
      </section>
    </main>
  )
}
