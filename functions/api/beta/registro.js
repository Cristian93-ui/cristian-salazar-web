import { json, error, ahora, aleatorio, limpio, correoValido } from '../../_lib/util.js'
import { avisoRegistro } from '../../_lib/correo.js'
import { ajustes, aprobarTester } from '../../_lib/aprobacion.js'

// POST /api/beta/registro  -> si la aprobación automática está encendida y hay lugar (tope), se aprueba solo
// y le llega la bienvenida; si no, queda "pendiente" (lista de espera) hasta que Cristian lo apruebe en el panel.
export async function onRequestPost({ request, env, waitUntil }) {
  let d
  try { d = await request.json() } catch { return error('Datos inválidos.') }
  if (limpio(d.sitio)) return json({ ok: true })            // trampa para robots (campo oculto)
  const nombre = limpio(d.nombre, 120), correo = limpio(d.correo, 160).toLowerCase()
  if (nombre.length < 2) return error('Escribe tu nombre.')
  if (!correoValido(correo)) return error('Revisa tu correo.')
  if (!limpio(d.daw)) return error('Dinos qué DAW usas.')
  if (!d.acepto) return error('Acepta las condiciones de la beta.')

  const existe = await env.DB.prepare('SELECT estado FROM testers WHERE correo = ?').bind(correo).first()
  if (existe) return json({ ok: true, yaRegistrado: true, estado: existe.estado })

  const id = aleatorio(8)
  await env.DB.prepare(`INSERT INTO testers (id, token, nombre, correo, pais, ciudad, whatsapp, daw, otros_daws, sistema, dedica,
      plugins_actuales, como_supo, comentario, estado, creado) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?, 'pendiente', ?)`)
    .bind(id, aleatorio(24), nombre, correo, limpio(d.pais, 60), limpio(d.ciudad, 80), limpio(d.whatsapp, 30),
      limpio(d.daw, 60), limpio(d.otros_daws, 200), limpio(d.sistema, 60), limpio(d.dedica, 200),
      limpio(d.plugins_actuales, 600), limpio(d.como_supo, 120), limpio(d.comentario, 1000), ahora())
    .run()
  const origen = new URL(request.url).origin
  let estado = 'pendiente'
  try {
    const a = await ajustes(env)
    if (a.auto && a.aprobados < a.tope) {
      const t = await env.DB.prepare('SELECT * FROM testers WHERE id = ?').bind(id).first()
      await aprobarTester(env, t, origen); estado = 'aprobado'
    } else if (a.auto) estado = 'espera'
  } catch { /* si falla la aprobación automática queda pendiente y Cristian la ve en el panel */ }
  waitUntil(avisoRegistro(env, { nombre, correo, pais: limpio(d.pais, 60), whatsapp: limpio(d.whatsapp, 30), daw: limpio(d.daw, 60),
    sistema: limpio(d.sistema, 60), dedica: limpio(d.dedica, 200), plugins_actuales: limpio(d.plugins_actuales, 600), como_supo: limpio(d.como_supo, 120) },
    origen, estado))
  return json({ ok: true, estado })
}
