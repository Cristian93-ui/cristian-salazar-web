import loyalImg from '../assets/screenshots/loyal-transportation.jpg'
import manuImg from '../assets/screenshots/manu-moreno.jpg'

export const WHATSAPP = 'https://wa.me/525530146439'
export const whatsapp = texto => `${WHATSAPP}?text=${encodeURIComponent(texto)}`
export const WHATSAPP_VISIBLE = '55 3014 6439'

export const mundos = [
  { n: '01', titulo: 'Audio y doblaje', ruta: '/audio', desc: 'Edición, mezcla, master y dirección de doblaje. 13 años en estudios de primer nivel.' },
  { n: '02', titulo: 'Plugins AVC', ruta: '/plugins', desc: '41 plugins de Audiovisual Code. Nombres claros, sonido honesto. Beta gratis 30 días.' },
  { n: '03', titulo: 'Web e IA', ruta: '/digital', desc: 'Sitios rápidos, automatizaciones con n8n y asistentes con IA para tu negocio.' },
  { n: '04', titulo: 'Estudio y podcast', ruta: '/estudio', desc: 'Producción de podcast, grabación y contenido, con Freemium Studio en CDMX.' },
]

export const plataformas = ['Netflix', 'Disney+', 'HBO', 'Prime Video', 'National Geographic', 'Fox', 'NBC', 'BBC']

export const proyectos = [
  {
    titulo: 'Manu Moreno', tipo: 'Plataforma educativa', mundo: 'Web', url: 'https://manumoreno.mx', img: manuImg, anio: '2024',
    desc: 'Plataforma de cursos de composición para el ganador del Latin Grammy Manu Moreno.', tags: ['React', 'Stripe', 'Supabase'],
  },
  {
    titulo: 'Loyal Transportation', tipo: 'Sitio web', mundo: 'Web', url: 'https://loyal-transportation.com', img: loyalImg, anio: '2025',
    desc: 'Sitio cinematográfico para transporte ejecutivo de lujo en CDMX.', tags: ['React', 'Cloudflare'],
  },
  {
    titulo: 'AVC Suite', tipo: 'Plugins de audio', mundo: 'Audio', url: '/plugins', anio: '2026',
    desc: '41 plugins AU y VST3 de Audiovisual Code: limpieza, mezcla, espacio y medición.', tags: ['C++', 'JUCE', 'DSP'],
  },
  {
    titulo: 'DubPilot', tipo: 'Software para estudios de doblaje', mundo: 'Audio', url: null, anio: '2026',
    desc: 'Plataforma para gestionar estudios de doblaje: llamados, salas, nómina y control de calidad. Soy cofundador.', tags: ['SaaS', 'Privado'],
  },
  {
    titulo: 'Incorrecto', tipo: 'Podcast', mundo: 'Estudio', url: null, anio: 'Continuo',
    desc: 'Producción mensual: edición, mezcla, diseño sonoro y miniaturas de cada episodio.', tags: ['Podcast', 'Mezcla'],
  },
  {
    titulo: 'Orden Seguridad Privada', tipo: 'Sitio corporativo', mundo: 'Web', url: null, anio: '2025',
    desc: 'Sitio corporativo para empresa de seguridad privada, entregado en 7 días.', tags: ['React', 'Cloudflare'],
  },
]
