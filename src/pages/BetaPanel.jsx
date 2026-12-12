import { useEffect, useMemo, useState } from 'react'
import { Mail, Check, X, RotateCcw, Download } from 'lucide-react'
import { todos } from '../data/plugins'

const display = { fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '-0.04em' }
const nombrePlugin = id => todos.find(p => p.id === id)?.nombre || id
const fecha = s => (s ? new Date(s).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) : '')

function correoBienvenida(t) {
  const enlace = `${location.origin}/beta/mia?t=${t.token}`
  const asunto = 'Ya estás dentro de la beta de AVC Suite'
  const cuerpo = `Hola ${t.nombre.split(' ')[0]}:

¡Gracias por sumarte a la beta de AVC Suite de Audiovisual Code!

Todo lo que necesitas está en tu página personal (descarga, tu código y el cuestionario de cada semana):
${enlace}

Tu código de activación (vale para toda la suite hasta el ${t.vence}):
${t.clave}

Cómo empezar:
1. Descarga el instalador desde tu página e instálalo. Lee primero el LÉEME que viene en la descarga (la beta todavía no lleva firma: en Mac, Ajustes del Sistema > Privacidad y seguridad > «Abrir de todos modos»; en Windows, «Más información» > «Ejecutar de todas formas»). Pro Tools: próximamente.
2. Abre cualquier plugin AVC en tu DAW, toca la etiqueta de abajo a la derecha y usa «Pegar y activar».
3. Cada lunes se abre un cuestionario de 3 minutos en tu misma página.

No compartas tu código ni el instalador, por favor.

Cristian Salazar
Audiovisual Code`
  return `mailto:${encodeURIComponent(t.correo)}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
}

function correoRecordatorio(lista, semana) {
  const asunto = `Beta AVC: el cuestionario de la semana ${semana} ya está abierto`
  const cuerpo = `Hola:

Ya está abierto el cuestionario de esta semana de la beta de AVC Suite. Son 3 minutos y nos ayudan muchísimo.

Lo encuentras en tu página personal (el enlace que te mandamos en el primer correo).

¡Gracias!
Cristian · Audiovisual Code`
  return `mailto:?bcc=${encodeURIComponent(lista.map(t => t.correo).join(','))}&subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
}

function csv(filas) {
  const cols = ['nombre', 'correo', 'pais', 'whatsapp', 'daw', 'sistema', 'dedica', 'plugins_actuales', 'como_supo', 'estado', 'creado', 'aprobado_en', 'vence', 'licencia_id', 'clave', 'respuestas', 'descargas']
  const esc = v => `"${String(v ?? '').replaceAll('"', '""')}"`
  return [cols.join(','), ...filas.map(f => cols.map(c => esc(f[c])).join(','))].join('\n')
}

export default function BetaPanel() {
  const [clave, setClave] = useState(sessionStorage.getItem('avc-panel') || '')
  const [entrada, setEntrada] = useState('')
  const [testers, setTesters] = useState(null)
  const [respuestas, setRespuestas] = useState([])
  const [vista, setVista] = useState('testers')
  const [err, setErr] = useState('')
  const [ocupado, setOcupado] = useState('')
  const [aj, setAj] = useState(null)          // { auto, tope, aprobados }
  const [tope, setTope] = useState('')

  const api = (ruta, opts = {}) => fetch('/api/beta/admin/' + ruta, { ...opts, headers: { authorization: 'Bearer ' + clave, 'content-type': 'application/json' } })
    .then(async r => { const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Error'); return j })

  const cargar = () => Promise.all([api('testers'), api('respuestas'), api('ajustes')])
    .then(([a, b, c]) => { setTesters(a.testers); setRespuestas(b.respuestas); setAj(c); setTope(String(c.tope)); setErr('') })
    .catch(e => { setErr(e.message); if (/Clave/.test(e.message)) { sessionStorage.removeItem('avc-panel'); setClave('') } })

  useEffect(() => { if (clave) cargar() }, [clave])   // eslint-disable-line react-hooks/exhaustive-deps

  async function guardarAj(cambio) {
    try { const c = await api('ajustes', { method: 'POST', body: JSON.stringify(cambio) }); setAj(c); setTope(String(c.tope)) }
    catch (e) { setErr(e.message) }
  }

  async function accion(t, ruta, cuerpo) {
    setOcupado(t.id)
    try { await api(ruta, { method: 'POST', body: JSON.stringify({ id: t.id, ...cuerpo }) }); await cargar() }
    catch (e) { setErr(e.message) }
    setOcupado('')
  }

  const grupos = useMemo(() => {
    const g = { pendiente: [], aprobado: [], rechazado: [] }
    for (const t of testers || []) (g[t.estado] || g.pendiente).push(t)
    return g
  }, [testers])

  const sinContestar = useMemo(() => grupos.aprobado.filter(t => t.semana > 0 && !(t.semanas || '').split(',').includes(String(t.semana))), [grupos])

  const resumen = useMemo(() => {
    const por = {}
    for (const r of respuestas) for (const [id, c] of Object.entries(r.datos.calif || {})) {
      por[id] ??= { n: 0, sonido: 0, facil: 0, cpu: 0 }
      por[id].n++; for (const k of ['sonido', 'facil', 'cpu']) por[id][k] += c[k] || 0
    }
    return Object.entries(por).map(([id, v]) => ({ id, n: v.n, sonido: v.sonido / v.n, facil: v.facil / v.n, cpu: v.cpu / v.n })).sort((a, b) => b.n - a.n)
  }, [respuestas])

  if (!clave) return (
    <main className="pt-24 md:pt-28"><section className="max-w-sm mx-auto px-6 py-24">
      <form onSubmit={e => { e.preventDefault(); sessionStorage.setItem('avc-panel', entrada); setClave(entrada) }} className="panel p-6 flex flex-col gap-4">
        <h1 className="text-white" style={{ ...display, fontSize: 32 }}>Panel de la beta</h1>
        <input type="password" className="campo" placeholder="Clave del panel" value={entrada} onChange={e => setEntrada(e.target.value)} />
        {err && <p className="text-sm" style={{ color: '#FF8A65' }}>{err}</p>}
        <button className="btn-primary justify-center">Entrar</button>
      </form>
    </section></main>
  )

  const Fila = ({ t }) => (
    <div className="panel p-4 grid md:grid-cols-[1.3fr_1fr_auto] gap-3 md:items-center">
      <div>
        <div className="text-text-primary font-semibold">{t.nombre} <span className="text-text-muted font-normal text-sm">· {t.correo}</span></div>
        <div className="text-text-muted text-xs mt-1">{[t.pais, t.daw, t.sistema, t.dedica].filter(Boolean).join(' · ')}</div>
        {t.plugins_actuales && <div className="text-text-muted text-xs mt-1 italic">Usa: {t.plugins_actuales}</div>}
      </div>
      <div className="text-xs text-text-muted font-mono leading-relaxed">
        registro {fecha(t.creado)}{t.vence && <> · vence {t.vence}</>}<br />
        {t.estado === 'aprobado' && <>semana {t.semana} · {t.respuestas} cuestionarios · {t.descargas} descargas{t.avisado_en ? ' · avisado' : ''}</>}
      </div>
      <div className="flex flex-wrap gap-2 md:justify-end">
        {t.estado === 'pendiente' && <>
          <button disabled={ocupado === t.id} onClick={() => accion(t, 'aprobar')} className="btn-primary text-sm py-2 px-4"><Check size={14} /> Aprobar</button>
          <button disabled={ocupado === t.id} onClick={() => accion(t, 'estado', { accion: 'rechazar' })} className="btn-ghost text-sm py-2 px-3"><X size={14} /></button>
        </>}
        {t.estado === 'aprobado' && <a href={correoBienvenida(t)} onClick={() => accion(t, 'estado', { accion: 'avisado' })}
          className={t.avisado_en ? 'btn-ghost text-sm py-2 px-4' : 'btn-primary text-sm py-2 px-4'}><Mail size={14} /> {t.avisado_en ? 'Reenviar correo' : 'Mandar correo'}</a>}
        {t.estado === 'rechazado' && <button onClick={() => accion(t, 'estado', { accion: 'pendiente' })} className="btn-ghost text-sm py-2 px-3"><RotateCcw size={14} /> Volver a pendiente</button>}
      </div>
    </div>
  )

  return (
    <main className="pt-24 md:pt-28">
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-24 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">Audiovisual Code · solo tú</p>
            <h1 className="text-white" style={{ ...display, fontSize: 48 }}>Panel de la beta</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {['testers', 'respuestas'].map(v => <button key={v} onClick={() => setVista(v)} className={vista === v ? 'btn-secondary text-sm py-2' : 'btn-ghost text-sm'}>{v === 'testers' ? 'Testers' : 'Respuestas'}</button>)}
            <button onClick={() => { const b = new Blob([csv(testers || [])], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'testers-avc-beta.csv'; a.click() }} className="btn-ghost text-sm"><Download size={14} /> CSV</button>
          </div>
        </div>
        {err && <p className="text-sm" style={{ color: '#FF8A65' }}>{err}</p>}
        {!testers ? <p className="text-text-muted">Cargando…</p> : vista === 'testers' ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[[aj?.auto ? 'Lista de espera' : 'Por aprobar', grupos.pendiente.length, '#F7C948'], ['En la beta', grupos.aprobado.length, '#6EE7A0'], ['Cuestionarios', respuestas.length, '#4FD8E8'], ['Sin contestar esta semana', sinContestar.length, '#FF8A65']].map(([t, n, c]) => (
                <div key={t} className="panel p-4"><div className="text-xs text-text-muted">{t}</div><div className="text-3xl font-semibold mt-1" style={{ color: c }}>{n}</div></div>
              ))}
            </div>
            {sinContestar.length > 0 && <a href={correoRecordatorio(sinContestar, Math.max(...sinContestar.map(t => t.semana)))} className="btn-secondary self-start text-sm"><Mail size={14} /> Recordatorio a los {sinContestar.length} que no han contestado</a>}
            {aj && (
              <div className="panel p-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <label className="flex items-center gap-2 text-text-primary cursor-pointer">
                  <input type="checkbox" checked={aj.auto} onChange={e => guardarAj({ auto: e.target.checked })} />
                  Aprobar solos al registrarse
                </label>
                <form onSubmit={e => { e.preventDefault(); guardarAj({ tope: Number(tope) }) }} className="flex items-center gap-2 text-text-muted">
                  hasta <input type="number" min="0" className="campo w-20 py-1" value={tope} onChange={e => setTope(e.target.value)} /> personas
                  {String(aj.tope) !== tope && <button className="btn-secondary text-xs py-1 px-3">Guardar</button>}
                </form>
                <span className="text-text-muted">{aj.aprobados} de {aj.tope} lugares ocupados{aj.auto && aj.aprobados >= aj.tope ? ' · los nuevos quedan en lista de espera' : ''}</span>
              </div>
            )}
            {['pendiente', 'aprobado', 'rechazado'].map(e => grupos[e].length > 0 && (
              <div key={e} className="flex flex-col gap-2">
                <h2 className="text-white" style={{ ...display, fontSize: 26 }}>{{ pendiente: aj?.auto ? 'Lista de espera' : 'Por aprobar', aprobado: 'En la beta', rechazado: 'Rechazados' }[e]}</h2>
                {grupos[e].map(t => <Fila key={t.id} t={t} />)}
              </div>
            ))}
            {testers.length === 0 && <p className="text-text-muted">Todavía no hay registros.</p>}
          </>
        ) : (
          <>
            <div className="panel p-5 overflow-x-auto">
              <h2 className="text-white mb-3" style={{ ...display, fontSize: 26 }}>Promedio por plugin (1 a 5)</h2>
              <table className="w-full text-sm">
                <thead className="text-text-muted text-xs"><tr><th className="text-left py-2">Plugin</th><th>Respuestas</th><th>Sonido</th><th>Facilidad</th><th>Consumo</th></tr></thead>
                <tbody>{resumen.map(r => (
                  <tr key={r.id} style={{ borderTop: '1px solid #2A3140' }}><td className="py-2 text-text-primary">{nombrePlugin(r.id)}</td>
                    <td className="text-center text-text-muted">{r.n}</td>{['sonido', 'facil', 'cpu'].map(k => <td key={k} className="text-center font-mono" style={{ color: r[k] >= 4 ? '#6EE7A0' : r[k] >= 3 ? '#F7C948' : '#FF8A65' }}>{r[k].toFixed(1)}</td>)}</tr>
                ))}</tbody>
              </table>
              {resumen.length === 0 && <p className="text-text-muted text-sm">Sin calificaciones todavía.</p>}
            </div>
            <div className="flex flex-col gap-3">
              {respuestas.map(r => (
                <div key={r.id} className="panel p-5 text-sm">
                  <div className="flex flex-wrap justify-between gap-2"><span className="text-text-primary font-semibold">{r.nombre} · semana {r.semana}</span><span className="text-text-muted font-mono text-xs">{fecha(r.creado)} · {r.daw}</span></div>
                  <div className="text-text-muted mt-2 leading-relaxed">
                    {r.datos.fallo && <div><b className="text-text-primary">Fallas:</b> {r.datos.fallo}{r.datos.fallo_detalle ? ` — ${r.datos.fallo_detalle}` : ''}</div>}
                    {r.datos.foco && <div><b className="text-text-primary">{nombrePlugin(r.datos.foco)}:</b> {[r.datos.foco_compara, r.datos.foco_pagado, r.datos.foco_falta].filter(Boolean).join(' · ')}</div>}
                    {r.datos.nombres && <div><b className="text-text-primary">Nombres:</b> {r.datos.nombres}{r.datos.nombres_detalle ? ` — ${r.datos.nombres_detalle}` : ''}</div>}
                    {r.datos.cambio && <div><b className="text-text-primary">Cambiaría:</b> {r.datos.cambio}</div>}
                    {r.datos.compraria && <div><b className="text-text-primary">Compraría:</b> {r.datos.compraria} · uno {r.datos.precio_uno || '—'} USD · suite {r.datos.precio_suite || '—'} USD · recomienda {r.datos.recomienda ?? '—'}/10</div>}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}
