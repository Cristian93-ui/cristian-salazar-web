import { json, error, ahora, soloAdmin } from '../../../_lib/util.js'

// POST /api/beta/admin/estado {id, accion: 'rechazar' | 'pendiente' | 'avisado'}
export async function onRequestPost({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const { id, accion } = await request.json().catch(() => ({}))
  if (accion === 'rechazar') await env.DB.prepare(`UPDATE testers SET estado = 'rechazado' WHERE id = ?`).bind(id).run()
  else if (accion === 'pendiente') await env.DB.prepare(`UPDATE testers SET estado = 'pendiente', clave = NULL, vence = NULL, aprobado_en = NULL, licencia_id = NULL WHERE id = ?`).bind(id).run()
  else if (accion === 'avisado') await env.DB.prepare(`UPDATE testers SET avisado_en = ? WHERE id = ?`).bind(ahora(), id).run()
  else return error('Acción desconocida.')
  return json({ ok: true })
}
