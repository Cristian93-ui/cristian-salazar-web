// Envío de correos con Cloudflare Email Service (Worker avc-correo por service binding). Si el binding no está, no falla: devuelve ok:false
// y el panel sigue ofreciendo el botón manual.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

export async function enviarCorreo(env, { para, asunto, texto, html, responderA }) {
  if ((!env.CORREO && !env.EMAIL) || !env.CORREO_REMITENTE) return { ok: false, motivo: 'sin-configurar' }
  const msg = {
    from: { email: env.CORREO_REMITENTE, name: 'Audiovisual Code' },
    to: para, subject: asunto, text: texto, html: html || `<pre style="font:15px/1.6 system-ui,sans-serif;white-space:pre-wrap">${esc(texto)}</pre>`,
    ...(responderA ? { replyTo: responderA } : {}),
  }
  try {
    if (env.CORREO) {
      // Worker avc-correo (Pages no tiene el binding de correo directo)
      const r = await env.CORREO.fetch('https://avc-correo/enviar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(msg) })
      const d = await r.json().catch(() => ({}))
      return d.ok ? { ok: true } : { ok: false, motivo: d.motivo || `http ${r.status}` }
    }
    await env.EMAIL.send(msg)
    return { ok: true }
  } catch (e) {
    return { ok: false, motivo: String(e?.message || e) }
  }
}

// Aviso a Cristian: alguien se registró.
export function avisoRegistro(env, t, origen, estado = 'pendiente') {
  const nota = estado === 'aprobado' ? 'Se aprobó solo y ya le llegó su acceso.' : estado === 'espera' ? 'Se llenaron los lugares: quedó en lista de espera. Puedes aprobarlo a mano o subir el tope en el panel.' : 'Está pendiente: apruébalo en el panel.'
  if (!env.AVISOS_CORREO) return Promise.resolve({ ok: false })
  const filas = [['Nombre', t.nombre], ['Correo', t.correo], ['País', t.pais], ['WhatsApp', t.whatsapp], ['DAW', t.daw], ['Equipo', t.sistema],
    ['Se dedica a', t.dedica], ['Plugins que usa', t.plugins_actuales], ['Cómo se enteró', t.como_supo]].filter(f => f[1])
  const texto = `Nuevo registro en la beta de AVC Suite\n\n${filas.map(f => `${f[0]}: ${f[1]}`).join('\n')}\n\n${nota}\nPanel: ${origen}/beta/panel`
  const html = `<div style="font:15px/1.6 system-ui,sans-serif;color:#151922"><h2 style="margin:0 0 12px">Nuevo registro en la beta</h2><p style="margin:0 0 12px">${esc(nota)}</p>
<table cellpadding="6" style="border-collapse:collapse">${filas.map(f => `<tr><td style="color:#667089">${esc(f[0])}</td><td><b>${esc(f[1])}</b></td></tr>`).join('')}</table>
<p><a href="${origen}/beta/panel" style="display:inline-block;margin-top:12px;background:#FF4D2E;color:#151922;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:600">Abrir el panel</a></p></div>`
  return enviarCorreo(env, { para: env.AVISOS_CORREO, asunto: `Beta AVC: se registró ${t.nombre}${estado === 'aprobado' ? ' (aprobado)' : estado === 'espera' ? ' (lista de espera)' : ''}`, texto, html, responderA: t.correo })
}

// Bienvenida al tester aprobado: su página personal y su código.
export function correoBienvenida(env, t, origen) {
  const enlace = `${origen}/beta/mia?t=${t.token}`
  const nombre = t.nombre.split(' ')[0]
  const texto = `Hola ${nombre}:

¡Gracias por sumarte a la beta de AVC Suite de Audiovisual Code!

Todo lo que necesitas está en tu página personal (descarga, tu código y el cuestionario de cada semana):
${enlace}

Tu código de activación (vale para toda la suite hasta el ${t.vence}):
${t.clave}

Cómo empezar:
1. Descarga el instalador desde tu página e instálalo. Lee primero el LÉEME que viene en la descarga: explica el aviso que sale la primera vez (la beta todavía no lleva firma) y cómo pasarlo. Pro Tools: próximamente; mientras tanto usa cualquier otro programa.
2. Abre cualquier plugin AVC en tu DAW, toca la etiqueta de abajo a la derecha y usa «Pegar y activar».
3. Cada semana se abre un cuestionario de 3 minutos en tu misma página.

No compartas tu código ni el instalador, por favor.

Cristian Salazar
Audiovisual Code`
  const html = `<div style="font:16px/1.6 system-ui,sans-serif;color:#151922;max-width:560px">
<p>Hola ${esc(nombre)}:</p>
<p>¡Gracias por sumarte a la beta de <b>AVC Suite</b> de Audiovisual Code!</p>
<p>Todo lo que necesitas está en tu página personal: la descarga, tu código y el cuestionario de cada semana.</p>
<p><a href="${enlace}" style="display:inline-block;background:#FF4D2E;color:#151922;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">Abrir mi página de la beta</a></p>
<p>Tu código de activación, válido para toda la suite hasta el <b>${esc(t.vence)}</b>:</p>
<pre style="background:#F1F2F5;padding:14px;border-radius:10px;font:12px/1.5 ui-monospace,monospace;white-space:pre-wrap;word-break:break-all">${esc(t.clave)}</pre>
<ol><li>Descarga el instalador desde tu página e instálalo. Lee primero el LÉEME que viene en la descarga: explica el aviso que sale la primera vez (la beta todavía no lleva firma) y cómo pasarlo. Pro Tools: próximamente; mientras tanto usa cualquier otro programa.</li><li>Abre cualquier plugin AVC, toca la etiqueta de abajo a la derecha y usa «Pegar y activar».</li><li>Cada semana se abre un cuestionario de 3 minutos en tu misma página.</li></ol>
<p style="color:#667089">No compartas tu código ni el instalador, por favor.</p>
<p>Cristian Salazar<br>Audiovisual Code</p></div>`
  return enviarCorreo(env, { para: t.correo, asunto: 'Ya estás dentro de la beta de AVC Suite', texto, html, responderA: env.AVISOS_CORREO })
}
