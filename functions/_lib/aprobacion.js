import { ahora } from './util.js'
import { firmarLicencia } from './licencia.js'
import { correoBienvenida } from './correo.js'

// Ajustes de la beta guardados en D1 (se crean solos la primera vez).
//   auto: '1' = se aprueba solo al registrarse mientras haya lugar; tope: cuántos aprobados como máximo.
const DEFECTO = { auto: '1', tope: '50' }

export async function ajustes(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS ajustes (clave TEXT PRIMARY KEY, valor TEXT)').run()
  const { results } = await env.DB.prepare('SELECT clave, valor FROM ajustes').all()
  const a = { ...DEFECTO }; for (const r of results) a[r.clave] = r.valor
  const aprobados = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM testers WHERE estado = 'aprobado'`).first()).n
  return { auto: a.auto === '1', tope: Math.max(0, parseInt(a.tope, 10) || 0), aprobados }
}

export async function guardarAjustes(env, { auto, tope }) {
  await ajustes(env)
  const poner = (k, v) => env.DB.prepare('INSERT INTO ajustes (clave, valor) VALUES (?, ?) ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor').bind(k, v).run()
  if (typeof auto === 'boolean') await poner('auto', auto ? '1' : '0')
  if (Number.isFinite(Number(tope)) && Number(tope) >= 0) await poner('tope', String(Math.min(10000, Math.floor(Number(tope)))))
  return ajustes(env)
}

// Firma su clave de 30 días, lo marca aprobado y le manda la bienvenida.
export async function aprobarTester(env, t, origen) {
  if (t.estado === 'aprobado' && t.clave) return { tester: t, correoEnviado: !!t.avisado_en }
  const dias = Number(env.DIAS_BETA || 30)
  const vence = new Date(Date.now() + dias * 86400000).toISOString().slice(0, 10)
  const lic = await firmarLicencia(env, { nombre: t.nombre, correo: t.correo, productos: ['suite'], vence })
  await env.DB.prepare(`UPDATE testers SET estado = 'aprobado', aprobado_en = ?, vence = ?, clave = ?, licencia_id = ? WHERE id = ?`)
    .bind(ahora(), vence, lic.clave, lic.id, t.id).run()
  let tester = await env.DB.prepare('SELECT * FROM testers WHERE id = ?').bind(t.id).first()
  const envio = await correoBienvenida(env, tester, origen)
  if (envio.ok) {
    await env.DB.prepare('UPDATE testers SET avisado_en = ? WHERE id = ?').bind(ahora(), t.id).run()
    tester = { ...tester, avisado_en: ahora() }
  }
  return { tester, correoEnviado: envio.ok }
}
