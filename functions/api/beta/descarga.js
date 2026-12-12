import { error, ahora, testerPorToken, vencido } from '../../_lib/util.js'

// GET /api/beta/descarga?t=<token>  -> el instalador, solo para testers aprobados y con la beta vigente.
export async function onRequestGet({ request, env }) {
  const t = new URL(request.url).searchParams.get('t')
  const tester = await testerPorToken(env, t)
  if (!tester || tester.estado !== 'aprobado') return error('Este enlace todavía no está aprobado.', 403)
  if (vencido(tester)) return error('Tu periodo de beta terminó.', 403)
  const u = new URL(request.url)
  const archivo = u.searchParams.get('so') === 'win' && env.ARCHIVO_INSTALADOR_WIN ? env.ARCHIVO_INSTALADOR_WIN : env.ARCHIVO_INSTALADOR
  const obj = await env.DESCARGAS.get(archivo)
  if (!obj) return error('El instalador todavía no está subido. Intenta más tarde.', 503)
  await env.DB.prepare('INSERT INTO descargas (tester_id, creado, pais) VALUES (?,?,?)')
    .bind(tester.id, ahora(), request.cf?.country || null).run()
  return new Response(obj.body, {
    headers: {
      'content-type': 'application/octet-stream',
      'content-length': String(obj.size),
      'content-disposition': `attachment; filename="${archivo}"`,
      'cache-control': 'no-store',
    },
  })
}
