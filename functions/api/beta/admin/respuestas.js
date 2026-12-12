import { json, soloAdmin } from '../../../_lib/util.js'

// GET /api/beta/admin/respuestas  -> todas las respuestas de los cuestionarios.
export async function onRequestGet({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const { results } = await env.DB.prepare(`SELECT r.*, t.nombre, t.correo, t.daw FROM respuestas r
      JOIN testers t ON t.id = r.tester_id ORDER BY r.creado DESC`).all()
  return json({ respuestas: results.map(r => ({ ...r, datos: JSON.parse(r.datos) })) })
}
