// Utilidades comunes de las funciones de la beta.

export const json = (datos, status = 200) =>
  new Response(JSON.stringify(datos), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })

export const error = (mensaje, status = 400) => json({ error: mensaje }, status)

export const ahora = () => new Date().toISOString()

export function aleatorio(bytes = 16) {
  const a = new Uint8Array(bytes)
  crypto.getRandomValues(a)
  return [...a].map(b => b.toString(16).padStart(2, '0')).join('')
}

// Texto limpio y con tope de largo.
export const limpio = (v, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export const correoValido = c => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)

// Compara en tiempo constante (para la clave del panel).
export function iguales(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let r = 0
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return r === 0
}

// El panel manda la clave en "Authorization: Bearer ...". Devuelve una Response de error o null si pasa.
export function soloAdmin(request, env) {
  const clave = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!env.ADMIN_CLAVE) return error('Falta configurar ADMIN_CLAVE en Cloudflare.', 500)
  if (!iguales(clave, env.ADMIN_CLAVE)) return error('Clave incorrecta.', 401)
  return null
}

export async function testerPorToken(env, token) {
  if (!token || token.length < 20) return null
  return env.DB.prepare('SELECT * FROM testers WHERE token = ?').bind(token).first()
}

// Semana del programa (1, 2, 3...) contada desde la aprobación.
export function semanaDe(tester) {
  if (!tester?.aprobado_en) return 0
  const dias = (Date.now() - Date.parse(tester.aprobado_en)) / 86400000
  return Math.floor(dias / 7) + 1
}

export const vencido = tester => !!tester?.vence && new Date().toISOString().slice(0, 10) > tester.vence
