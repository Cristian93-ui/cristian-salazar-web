// Plugins de AVC Suite que entran en la beta (los de doblaje se quedan fuera por ahora).
// id = nombre interno del producto (igual que en la licencia y en el cuestionario).
import { detalles } from './detalles'
import { guias } from './guias'

export const categorias = [
  {
    nombre: 'Limpieza y restauración',
    color: '#6EE7A0',
    plugins: [
      { id: 'prismacalma', nombre: 'Reducción de ruido', desc: 'Quita el ruido de fondo sin dañar la voz. Adaptativo o con perfil aprendido.' },
      { id: 'prismacolmena', nombre: 'Quita zumbido', desc: 'Elimina el zumbido eléctrico de 50/60 Hz y sus armónicos.' },
      { id: 'prismapulido', nombre: 'Quita clics', desc: 'Clics, pops y crujidos fuera, en tiempo real.' },
      { id: 'prismaremiendo', nombre: 'Quita saturación', desc: 'Reconstruye los picos de una toma que se recortó.' },
      { id: 'prismadesierto', nombre: 'Quita reverb', desc: 'Seca la voz grabada en un cuarto con mucha reverberación.' },
      { id: 'prismaviento', nombre: 'Quita viento', desc: 'Limpia los golpes de viento en el micrófono.' },
      { id: 'prismaroce', nombre: 'Quita roce de ropa', desc: 'Quita el roce de la ropa en el lavalier y deja la voz.' },
      { id: 'prismaaliento', nombre: 'Respiraciones', desc: 'Baja respiraciones y ruidos de boca sin cortar.' },
      { id: 'prismaoraculo', nombre: 'Separador de pistas', desc: 'Separa voz, música y efectos y exporta stems.' },
    ],
  },
  {
    nombre: 'Mezcla y dinámica',
    color: '#4FD8E8',
    plugins: [
      { id: 'prismaeq', nombre: 'EQ', desc: 'Ecualizador paramétrico de 24 bandas con analizador y Match EQ.' },
      { id: 'prismaclasico', nombre: 'Compresor clásico', desc: 'Cuatro compresores de estilo clásico: FET, óptico, válvula y VCA.' },
      { id: 'prismafuria', nombre: 'Compresor agresivo', desc: 'Compresión con carácter para baterías, voces y rooms.' },
      { id: 'prismaamalgama', nombre: 'Compresor de bus', desc: 'Pega la mezcla como una consola de bus.' },
      { id: 'prismamultibanda', nombre: 'Compresor multibanda', desc: 'Controla cada rango de frecuencias por separado.' },
      { id: 'prismalimitador', nombre: 'Limitador', desc: 'Limitador true peak, también en 5.1 y 7.1.' },
      { id: 'prismadeesser', nombre: 'De-esser', desc: 'Controla las sibilancias de la voz.' },
      { id: 'prismapuerta', nombre: 'Gate', desc: 'Puerta de ruido y expansor.' },
      { id: 'prismatransientes', nombre: 'Transientes', desc: 'Más o menos ataque y sustain, sin compresor.' },
      { id: 'prismasaturacion', nombre: 'Saturación', desc: 'Cinta, válvula, transistor y distorsión para dar color.' },
      { id: 'prismahueco', nombre: 'Ducking', desc: 'Abre espacio a la voz en la música solo donde suena.' },
    ],
  },
  {
    nombre: 'Cadenas de un gesto',
    color: '#F7C948',
    plugins: [
      { id: 'prismaaria', nombre: 'Cadena de voz', desc: 'Todo lo que lleva una voz, en un solo plugin.' },
      { id: 'prismatrueno', nombre: 'Cadena de batería', desc: 'Pegada, cuerpo y room para la batería.' },
      { id: 'prismaabismo', nombre: 'Cadena de bajo', desc: 'Graves firmes y que se oyen en cualquier bocina.' },
    ],
  },
  {
    nombre: 'Espacio y efectos',
    color: '#9B7BFF',
    plugins: [
      { id: 'prismareverb', nombre: 'Reverb', desc: 'Diez tipos de reverb: sala, cuarto, placa, resorte, shimmer y más.' },
      { id: 'prismahuella', nombre: 'Reverb de convolución', desc: 'Espacios reales a partir de respuestas al impulso.' },
      { id: 'prismaarmonia', nombre: 'Reverb afinada', desc: 'Una reverb que solo deja sonar las notas de la tonalidad.' },
      { id: 'prismadelay', nombre: 'Delay', desc: 'Ecos y repeticiones con tempo, filtros y modulación.' },
      { id: 'prismamovimiento', nombre: 'Chorus, flanger y phaser', desc: 'Modulación clásica en un solo lugar.' },
      { id: 'prismaantena', nombre: 'Teléfono y radio', desc: 'Teléfonos, radios, bocinas y altavoces.' },
      { id: 'prismarayon', nombre: 'Glitch', desc: 'Glitch de CD rayado y cinta que se traba.' },
      { id: 'prismacampana', nombre: 'Resonador', desc: 'Cualquier sonido, afinado en las notas que tocas.' },
      { id: 'prismaquimera', nombre: 'Voces de criatura', desc: 'Monstruos, robots y criaturas a partir de una voz.' },
      { id: 'prismaforja', nombre: 'Amplificador de guitarra', desc: 'Pedalera completa: pedales, amplis y gabinetes.' },
      { id: 'prismapisada', nombre: 'Pasos de foley', desc: 'Pasos que se tocan con un teclado MIDI.' },
    ],
  },
  {
    nombre: 'Medición y master',
    color: '#FF8A65',
    plugins: [
      { id: 'prismaloudness', nombre: 'Loudness', desc: 'Mide y corrige loudness para Netflix, Spotify, YouTube y más.' },
      { id: 'prismaanalisis', nombre: 'Analizador', desc: 'Espectro, fase, estéreo y medidores.' },
      { id: 'prismaespejo', nombre: 'Master por referencia', desc: 'Compara tu master con una canción de referencia.' },
      { id: 'prismabalanza', nombre: 'Comparar a igual volumen', desc: 'Antes y después sin que el volumen te engañe.' },
      { id: 'prismaclaridad', nombre: 'Inteligibilidad', desc: 'Mide qué tan clara se entiende la voz en la mezcla.' },
      { id: 'prismacupula', nombre: 'Upmix surround', desc: 'Lleva tu estéreo a 5.1, 7.1 o 7.1.4.' },
      { id: 'prismatono', nombre: 'Afinador de voz', desc: 'Afinación de voz en tiempo real.' },
    ],
  },
]

// Capturas: src/assets/plugins/<slug>.jpg (si falta alguna, la tarjeta dibuja un fondo propio).
const capturas = import.meta.glob('../assets/plugins/*.jpg', { eager: true, import: 'default' })
const slugDe = id => id.replace('prisma', '')

export const todos = categorias.flatMap(c => c.plugins.map(p => ({
  ...p, ...detalles[p.id], guia: guias[p.id], slug: slugDe(p.id), categoria: c.nombre, color: c.color,
  img: capturas[`../assets/plugins/${slugDe(p.id)}.jpg`] || null,
})))
export const porSlug = slug => todos.find(p => p.slug === slug)
export const total = todos.length
