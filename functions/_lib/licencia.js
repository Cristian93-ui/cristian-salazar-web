// Claves de licencia SLZR1- (las mismas que genera _distribucion/licencias/generar-licencia.sh).
//   SLZR1-<base64 del JSON>.<base64 de la firma ECDSA P-256 / SHA-256 en DER sobre el texto base64>
// La clave privada vive como secreto LICENCIA_PRIVADA (PEM PKCS#8). Nunca en el código.

const b64 = bytes => {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s)
}

function pemABytes(pem) {
  const cuerpo = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')
  return Uint8Array.from(atob(cuerpo), c => c.charCodeAt(0))
}

// WebCrypto firma en r||s (64 bytes); los plugins esperan DER (X9.62).
function rawADer(raw) {
  const entero = bytes => {
    let i = 0
    while (i < bytes.length - 1 && bytes[i] === 0) i++
    let v = bytes.slice(i)
    if (v[0] & 0x80) v = Uint8Array.from([0, ...v])
    return [0x02, v.length, ...v]
  }
  const r = entero(raw.slice(0, 32)), s = entero(raw.slice(32))
  return Uint8Array.from([0x30, r.length + s.length, ...r, ...s])
}

export async function firmarLicencia(env, { nombre, correo, productos = ['suite'], vence }) {
  if (!env.LICENCIA_PRIVADA) throw new Error('Falta el secreto LICENCIA_PRIVADA en Cloudflare.')
  const hoy = new Date().toISOString().slice(0, 10)
  const azar = new Uint8Array(4); crypto.getRandomValues(azar)
  const id = hoy.replaceAll('-', '') + '-' + [...azar].map(b => b.toString(16).padStart(2, '0')).join('')
  // Mismo orden de campos y formato compacto que el script de la Mac.
  const datosJson = JSON.stringify({ v: 1, id, n: nombre, e: correo, p: productos, f: hoy, x: vence || '' })
  const datos = b64(new TextEncoder().encode(datosJson))
  const llave = await crypto.subtle.importKey('pkcs8', pemABytes(env.LICENCIA_PRIVADA), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
  const raw = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, llave, new TextEncoder().encode(datos)))
  return { id, clave: `SLZR1-${datos}.${b64(rawADer(raw))}` }
}
