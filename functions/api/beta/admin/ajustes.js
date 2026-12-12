import { json, soloAdmin } from '../../../_lib/util.js'
import { ajustes, guardarAjustes } from '../../../_lib/aprobacion.js'

// GET  /api/beta/admin/ajustes            -> { auto, tope, aprobados }
// POST /api/beta/admin/ajustes {auto, tope}
export async function onRequestGet({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  return json(await ajustes(env))
}
export async function onRequestPost({ request, env }) {
  const no = soloAdmin(request, env); if (no) return no
  const d = await request.json().catch(() => ({}))
  return json(await guardarAjustes(env, d))
}
