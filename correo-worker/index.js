// Recibe {from, to, subject, text, html, replyTo} del sitio y lo manda con Email Service.
// Solo se puede llamar desde el sitio (service binding); no tiene ruta pública.
export default {
  async fetch(req, env) {
    if (req.method !== 'POST') return new Response('no', { status: 405 })
    try {
      const m = await req.json()
      const r = await env.EMAIL.send({
        from: m.from, to: m.to, subject: m.subject, text: m.text, html: m.html,
        ...(m.replyTo ? { replyTo: m.replyTo } : {}),
      })
      return Response.json({ ok: true, id: r?.messageId || null })
    } catch (e) {
      return Response.json({ ok: false, motivo: String(e?.message || e) }, { status: 502 })
    }
  },
}
