import { json, error, ahora, soloAdmin } from '../../../_lib/util.js'
import { firmarLicencia } from '../../../_lib/licencia.js'

// POST /api/beta/admin/aprobar {id}  -> firma su clave de 30 días y lo deja listo para avisarle.
export async function onRequestPost({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const { id } = await request.json().catch(() => ({}))
  const t = await env.DB.prepare('SELECT * FROM testers WHERE id = ?').bind(id || '').first()
  if (!t) return error('No encontré a ese tester.', 404)
  if (t.estado === 'aprobado' && t.clave) return json({ ok: true, tester: t })
  const dias = Number(env.DIAS_BETA || 30)
  const vence = new Date(Date.now() + dias * 86400000).toISOString().slice(0, 10)
  let lic
  try { lic = await firmarLicencia(env, { nombre: t.nombre, correo: t.correo, productos: ['suite'], vence }) }
  catch (e) { return error(e.message, 500) }
  await env.DB.prepare(`UPDATE testers SET estado = 'aprobado', aprobado_en = ?, vence = ?, clave = ?, licencia_id = ? WHERE id = ?`)
    .bind(ahora(), vence, lic.clave, lic.id, t.id).run()
  return json({ ok: true, tester: await env.DB.prepare('SELECT * FROM testers WHERE id = ?').bind(t.id).first() })
}
