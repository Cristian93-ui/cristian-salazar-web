// Arma "Guía de los plugins AVC" en PDF a partir de src/data (guias.js, detalles.js, plugins.js).
//   node scripts/guia-pdf.mjs <carpeta-de-trabajo> [carpeta-de-capturas]
// Deja el PDF en public/guia-plugins-avc.pdf. Usa Google Chrome sin ventana para imprimir.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const trabajo = path.resolve(process.argv[2] || '.guia-pdf')
const capturas = path.resolve(process.argv[3] || path.join(raiz, 'src/assets/plugins'))
const { guias } = await import(pathToFileURL(path.join(raiz, 'src/data/guias.js')))
const { detalles } = await import(pathToFileURL(path.join(raiz, 'src/data/detalles.js')))

// Categorías y nombres, leídos de plugins.js (ese archivo usa import.meta.glob de Vite y no se importa en Node).
const fuente = fs.readFileSync(path.join(raiz, 'src/data/plugins.js'), 'utf8')
const categorias = []
for (const bloque of fuente.split(/\n  \{\n/).slice(1)) {
  const nombre = bloque.match(/nombre: '([^']+)'/)[1]
  const color = bloque.match(/color: '([^']+)'/)[1]
  const plugins = [...bloque.matchAll(/\{ id: '(\w+)', nombre: '([^']+)', desc: '([^']+)' \}/g)].map(m => ({ id: m[1], nombre: m[2], desc: m[3] }))
  categorias.push({ nombre, color, plugins })
}
const total = categorias.reduce((n, c) => n + c.plugins.length, 0)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const pagina = (p, c) => {
  const d = detalles[p.id] || {}, g = guias[p.id]
  const img = path.join(capturas, p.id.replace('prisma', '') + '.jpg')
  return `<section class="plugin" style="--c:${c.color}">
  <div class="cat"><i></i>${esc(c.nombre)}</div>
  <h2>AVC ${esc(p.nombre)}</h2>
  <p class="lema">${esc(d.lema || p.desc)}</p>
  ${fs.existsSync(img) ? `<img src="${pathToFileURL(img)}">` : ''}
  <p class="intro">${esc(d.intro || p.desc)}</p>
  <div class="cols">
    <div><h3>Uso rápido</h3><ol>${g.pasos.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <div class="tip"><b>Consejo</b> ${esc(g.consejo)}</div></div>
    <div><h3>Controles principales</h3><dl>${g.controles.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
  </div>
</section>`
}

const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Guía de los plugins AVC</title><style>
@page { size: A4; margin: 14mm 15mm 14mm }
@page :first { margin: 0 }
* { box-sizing: border-box }
body { font-family: -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif; color: #1b2230; font-size: 9.6pt; line-height: 1.42; margin: 0 }
h1, h2, h3 { margin: 0; letter-spacing: -.01em }
.portada { height: 296mm; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always;
  background: linear-gradient(160deg, #1a2333, #0f1520); color: #e8edf5; margin: 0; padding: 40mm 24mm 26mm }
.portada .marca { font: 600 10pt/1 Menlo, monospace; letter-spacing: .22em; color: #4fd8e8 }
.portada h1 { font-size: 40pt; line-height: 1.02; margin-top: 16mm }
.portada p { font-size: 12pt; color: #a9b4c6; max-width: 135mm; margin-top: 8mm }
.portada .pie { font-size: 9.5pt; color: #8a96aa }
.indice, .antes { page-break-after: always }
.indice h2, .antes h2 { font-size: 20pt; margin-bottom: 6mm }
.indice h3 { font-size: 10pt; margin: 4mm 0 1mm; color: var(--c) }
.indice { font-size: 8.4pt; line-height: 1.3 }
.indice ul { list-style: none; padding: 0; margin: 0; columns: 2; column-gap: 10mm }
.indice li { padding: .7mm 0; border-bottom: 1px solid #e3e7ee; break-inside: avoid }
.indice li b { font-weight: 600 }
.indice li span { color: #6b7588 }
.antes h3 { font-size: 11.5pt; margin: 6mm 0 2mm }
.antes ol, .antes ul { margin: 0; padding-left: 5mm }
.antes li { margin: 1.2mm 0 }
.plugin { page-break-after: always; padding-top: 1mm }
.cat { font: 600 7.5pt/1 Menlo, monospace; letter-spacing: .16em; text-transform: uppercase; color: #6b7588; display: flex; align-items: center; gap: 2mm }
.cat i { width: 2.2mm; height: 2.2mm; border-radius: 50%; background: var(--c) }
.plugin h2 { font-size: 23pt; margin-top: 3mm }
.lema { font-size: 12.5pt; color: #46516a; margin: 1.5mm 0 4mm; font-style: italic }
.plugin img { width: 100%; height: 78mm; object-fit: cover; object-position: top; border-radius: 3mm; border: 1px solid #d9dee7 }
.intro { margin: 4mm 0 5mm; font-size: 10.2pt }
.cols { display: grid; grid-template-columns: 1fr 1.08fr; gap: 8mm }
h3 { font-size: 10pt; text-transform: uppercase; letter-spacing: .08em; color: #46516a; border-bottom: 2px solid var(--c); padding-bottom: 1.5mm; margin-bottom: 2.5mm }
ol { margin: 0; padding-left: 5mm } ol li { margin-bottom: 2mm }
dl { margin: 0 } dt { font-weight: 650; margin-top: 1.8mm } dd { margin: .3mm 0 0; color: #3b4558 }
.tip { margin-top: 4mm; padding: 3mm 3.5mm; border-left: 3px solid var(--c); background: #f3f5f9; border-radius: 0 2mm 2mm 0 }
.tip b { display: block; font-size: 8pt; text-transform: uppercase; letter-spacing: .08em; margin-bottom: .8mm }
</style></head><body>
<section class="portada">
  <div class="marca">AUDIOVISUAL CODE</div>
  <div><h1>Guía de los<br>plugins AVC</h1>
  <p>Para qué sirve cada uno, sus controles principales y cómo empezar en un minuto. ${total} plugins de AVC Suite Beta.</p></div>
  <div class="pie">cristiansalazar.com.mx/beta · Versión beta</div>
</section>
<section class="antes">
  <h2>Antes de empezar</h2>
  <h3>Dónde aparecen</h3>
  <p>Abre tu programa de audio y busca el fabricante <b>Audiovisual Code</b>: todos los plugins empiezan con <b>AVC</b>. Si tu programa ya estaba abierto, ciérralo y vuelve a abrirlo después de instalar.</p>
  <h3>Activar la beta</h3>
  <ol><li>Abre cualquier plugin AVC.</li><li>Toca la etiqueta de abajo a la derecha.</li><li>Pega el código que te llegó por correo y pulsa <b>Pegar y activar</b>. Un código activa toda la suite durante 30 días.</li></ol>
  <h3>Formatos</h3>
  <ul><li><b>Mac:</b> AU (Logic Pro, GarageBand y otros) y VST3 (REAPER, Cubase, Studio One, Ableton Live y otros).</li>
  <li><b>Windows:</b> VST3 (REAPER, Cubase, Studio One, Ableton Live, FL Studio y otros).</li>
  <li><b>Pro Tools:</b> próximamente. Mientras tanto, usa cualquier otro programa de la lista.</li></ul>
  <h3>Trucos que sirven en casi todos</h3>
  <ul><li><b>Escuchar lo que se quita</b> o <b>Delta</b>: oyes solo lo que el plugin cambia. Si ahí se oye algo que querías conservar, te pasaste.</li>
  <li><b>Mezcla</b> en 0 % deja pasar la señal original exacta; úsala para procesar en paralelo.</li>
  <li><b>Doble clic</b> en una perilla la regresa a su valor de fábrica.</li>
  <li>Los <b>presets</b> están arriba: son el camino más rápido para empezar.</li></ul>
  <h3>Tu opinión</h3>
  <p>Cada semana te llega un cuestionario corto. Ayuda y cuestionario: <b>cristiansalazar.com.mx/beta</b></p>
</section>
<section class="indice"><h2>Los ${total} plugins</h2>
${categorias.map(c => `<div style="--c:${c.color}"><h3>${esc(c.nombre)}</h3><ul>${c.plugins.map(p => `<li><b>AVC ${esc(p.nombre)}</b> <span>· ${esc(p.desc)}</span></li>`).join('')}</ul></div>`).join('')}
</section>
${categorias.flatMap(c => c.plugins.map(p => pagina(p, c))).join('\n')}
</body></html>`

fs.mkdirSync(trabajo, { recursive: true })
const htmlArchivo = path.join(trabajo, 'guia.html')
fs.writeFileSync(htmlArchivo, html)
const salida = path.join(raiz, 'public/guia-plugins-avc.pdf')
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${path.join(trabajo, 'chrome')}`,
  `--print-to-pdf=${salida}`, '--allow-file-access-from-files', pathToFileURL(htmlArchivo).href,
], { stdio: 'ignore' })
console.log('Listo:', salida, (fs.statSync(salida).size / 1e6).toFixed(1), 'MB')
