import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { WHATSAPP, WHATSAPP_VISIBLE } from '../data/sitio'

const columnas = [
  ['Trabajo', [['/audio', 'Audio y doblaje'], ['/digital', 'Web e IA'], ['/estudio', 'Estudio y podcast'], ['/proyectos', 'Proyectos']]],
  ['Audiovisual Code', [['/plugins', 'AVC Suite'], ['/beta', 'Beta gratis 30 días']]],
]

export default function Footer() {
  return (
    <footer className="border-t border-border-dim mt-10">
      <div className="contenedor pt-20 md:pt-28 pb-10">
        <p className="rotulo">¿Tienes un proyecto?</p>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group inline-flex items-end gap-4 mt-4">
          <span className="font-display font-bold titulo-xl group-hover:text-rec transition-colors">Hablemos</span>
          <ArrowUpRight className="mb-3 md:mb-8 text-text-muted group-hover:text-rec transition-all group-hover:-translate-y-1 group-hover:translate-x-1" size={56} strokeWidth={1.25} />
        </a>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-20 pt-10 border-t border-border-dim">
          <div className="col-span-2">
            <div className="flex items-center gap-3"><span className="punto-rec" /><span className="font-display font-bold text-xl tracking-tight">Cristian Salazar</span></div>
            <p className="text-text-muted text-sm leading-relaxed mt-4 max-w-sm">Ingeniero de audio en CDMX. Plugins y herramientas de audio con Audiovisual Code.</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-6 text-sm text-text-primary hover:text-rec transition-colors">
              WhatsApp {WHATSAPP_VISIBLE} <ArrowUpRight size={14} />
            </a>
          </div>
          {columnas.map(([titulo, items]) => (
            <div key={titulo}>
              <p className="rotulo mb-5">{titulo}</p>
              <ul className="flex flex-col gap-3">
                {items.map(([to, label]) => <li key={to}><Link to={to} className="text-sm text-text-muted hover:text-text-primary transition-colors">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-4 mt-16 font-mono text-[11px] text-text-faint">
          <span>© {new Date().getFullYear()} Cristian Salazar · Audiovisual Code</span>
          <span>CDMX · 19.43° N, 99.13° O</span>
        </div>
      </div>
    </footer>
  )
}
