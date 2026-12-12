import { json, error, ahora, testerPorToken, semanaDe } from '../../_lib/util.js'

// POST /api/beta/semana?t=<token>  -> guarda el cuestionario de la semana (se puede volver a enviar y se actualiza).
export async function onRequestPost({ request, env }) {
  const t = new URL(request.url).searchParams.get('t')
  const tester = await testerPorToken(env, t)
  if (!tester || tester.estado !== 'aprobado') return error('Enlace no válido.', 403)
  let d
  try { d = await request.json() } catch { return error('Datos inválidos.') }
  const texto = JSON.stringify(d ?? {})
  if (texto.length > 20000) return error('Respuesta demasiado larga.')
  const semana = Math.max(1, semanaDe(tester))
  await env.DB.prepare(`INSERT INTO respuestas (tester_id, semana, creado, datos) VALUES (?,?,?,?)
      ON CONFLICT (tester_id, semana) DO UPDATE SET datos = excluded.datos, creado = excluded.creado`)
    .bind(tester.id, semana, ahora(), texto).run()
  return json({ ok: true, semana })
}
