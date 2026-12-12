import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Captura from './Captura'

export default function TarjetaPlugin({ p, grande = false }) {
  return (
    <Link to={`/plugins/${p.slug}`} className="group block rounded-2xl border border-border-dim bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-border-base"
      style={{ '--c': p.color }}>
      <div className={`relative overflow-hidden ${grande ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]"><Captura p={p} /></div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, transparent 72%, rgba(28,34,48,0.96))' }} />
        <div className="absolute inset-x-0 bottom-0 h-px opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: p.color, boxShadow: `0 0 24px 2px ${p.color}` }} />
      </div>
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-text-muted">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />{p.categoria}
        </div>
        <div className="flex items-start justify-between gap-3 mt-2">
          <h3 className={`font-display font-bold tracking-tight ${grande ? 'text-3xl' : 'text-2xl'}`}>{p.nombre}</h3>
          <ArrowUpRight size={20} strokeWidth={1.5} className="shrink-0 mt-1 text-text-faint transition-all group-hover:text-text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
        <p className="text-text-muted text-sm leading-relaxed mt-2">{p.lema || p.desc}</p>
      </div>
    </Link>
  )
}
