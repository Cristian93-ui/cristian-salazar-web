import { json, error, soloAdmin } from '../../../_lib/util.js'
import { aprobarTester } from '../../../_lib/aprobacion.js'

// POST /api/beta/admin/aprobar {id}  -> firma su clave de 30 días y le manda la bienvenida.
export async function onRequestPost({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const { id } = await request.json().catch(() => ({}))
  const t = await env.DB.prepare('SELECT * FROM testers WHERE id = ?').bind(id || '').first()
  if (!t) return error('No encontré a ese tester.', 404)
  try { return json({ ok: true, ...(await aprobarTester(env, t, new URL(request.url).origin)) }) }
  catch (e) { return error(e.message, 500) }
}
