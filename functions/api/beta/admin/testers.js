import { json, soloAdmin, semanaDe } from '../../../_lib/util.js'

// GET /api/beta/admin/testers  -> lista para el panel (con cuántas semanas contestó y cuántas descargas).
export async function onRequestGet({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const { results } = await env.DB.prepare(`SELECT t.*,
      (SELECT COUNT(*) FROM respuestas r WHERE r.tester_id = t.id) AS respuestas,
      (SELECT GROUP_CONCAT(semana) FROM respuestas r WHERE r.tester_id = t.id) AS semanas,
      (SELECT COUNT(*) FROM descargas d WHERE d.tester_id = t.id) AS descargas
    FROM testers t ORDER BY t.creado DESC`).all()
  return json({ testers: results.map(t => ({ ...t, semana: semanaDe(t) })) })
}
