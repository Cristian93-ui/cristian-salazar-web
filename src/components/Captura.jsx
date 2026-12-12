// Imagen del plugin. Si todavía no hay captura, dibuja un panel con su color y unas curvas.
export default function Captura({ p, className = '', eager = false }) {
  if (p.img) return <img src={p.img} alt={`AVC ${p.nombre}`} loading={eager ? 'eager' : 'lazy'} className={`block w-full h-full object-cover object-left-top ${className}`} />
  const n = p.slug.length
  return (
    <div className={`w-full h-full relative overflow-hidden ${className}`} style={{ background: `radial-gradient(circle at 70% 20%, ${p.color}26, transparent 60%), #0B0F16` }}>
      <svg viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        {[0, 1, 2].map(i => (
          <path key={i} fill="none" stroke={p.color} strokeOpacity={0.55 - i * 0.16} strokeWidth="1.5"
            d={`M0 ${150 + i * 14} C 80 ${60 + n * 4 + i * 20}, 150 ${210 - n * 3}, 220 ${130 + i * 10} S 340 ${70 + n * 5}, 400 ${140 + i * 12}`} />
        ))}
      </svg>
      <div className="absolute left-4 top-3 font-mono text-[9px] tracking-[0.2em] text-text-muted">AUDIOVISUAL CODE</div>
      <div className="absolute left-4 top-6 font-semibold text-sm" style={{ color: p.color }}>{p.nombre}</div>
    </div>
  )
}
