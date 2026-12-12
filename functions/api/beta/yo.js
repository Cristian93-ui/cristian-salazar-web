import { json, error, testerPorToken, semanaDe, vencido } from '../../_lib/util.js'

// GET /api/beta/yo?t=<token>  -> lo que ve el tester en su página (descarga, código, cuestionario).
export async function onRequestGet({ request, env }) {
  const t = new URL(request.url).searchParams.get('t')
  const tester = await testerPorToken(env, t)
  if (!tester) return error('Enlace no válido.', 404)
  const semana = semanaDe(tester)
  const contestada = semana
    ? !!(await env.DB.prepare('SELECT 1 FROM respuestas WHERE tester_id = ? AND semana = ?').bind(tester.id, semana).first())
    : false
  return json({
    nombre: tester.nombre, estado: tester.estado, vence: tester.vence, vencido: vencido(tester),
    clave: tester.estado === 'aprobado' ? tester.clave : null,
    semana, contestada, archivo: env.ARCHIVO_INSTALADOR, archivoWin: env.ARCHIVO_INSTALADOR_WIN || null,
  })
}
