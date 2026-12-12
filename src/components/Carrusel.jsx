import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Captura from './Captura'
import { todos } from '../data/plugins'

// Capturas que se van turnando solas; al pasar el ratón se detiene.
export default function Carrusel({ ids = ['eq', 'calma', 'reverb', 'loudness', 'hueco', 'clasico', 'limitador', 'delay'] }) {
  const lista = ids.map(s => todos.find(p => p.slug === s)).filter(Boolean)
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  useEffect(() => {
    if (pausa || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI(v => (v + 1) % lista.length), 3200)
    return () => clearInterval(id)
  }, [pausa, lista.length])
  const p = lista[i]

  return (
    <div onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <Link to={`/plugins/${p.slug}`} className="block relative aspect-[16/10] rounded-2xl overflow-hidden border border-border-base"
        style={{ boxShadow: `0 50px 120px -30px ${p.color}55, 0 30px 80px -20px rgba(0,0,0,.9)`, transition: 'box-shadow .8s' }}>
        {lista.map((q, k) => (
          <div key={q.id} className="absolute inset-0 transition-all duration-700" style={{ opacity: k === i ? 1 : 0, transform: k === i ? 'scale(1)' : 'scale(1.04)' }}>
            <Captura p={q} eager={k < 2} />
          </div>
        ))}
      </Link>
      <div className="flex items-center justify-between gap-4 mt-5">
        <div className="min-w-0">
          <div className="font-mono text-[10px] tracking-[0.18em] text-text-muted">AVC</div>
          <div className="font-display font-bold text-xl tracking-tight truncate" style={{ color: p.color }}>{p.nombre}</div>
        </div>
        <div className="flex gap-1.5 shrink-0">
          {lista.map((q, k) => (
            <button key={q.id} onClick={() => setI(k)} aria-label={q.nombre} className="h-1.5 rounded-full transition-all duration-300"
              style={{ width: k === i ? 28 : 8, background: k === i ? p.color : '#3A4254' }} />
          ))}
        </div>
      </div>
    </div>
  )
}
