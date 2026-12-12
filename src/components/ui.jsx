import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Aparece al entrar en pantalla
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('revealed'); obs.disconnect() }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s` }} {...rest}>{children}</Tag>
}

// "01 — AUDIO Y DOBLAJE"
export function Rotulo({ n, children, className = '' }) {
  return (
    <div className={`rotulo flex items-center gap-3 ${className}`}>
      {n && <span className="text-text-primary">{n}</span>}
      {n && <span className="w-8 h-px bg-border-base" />}
      <span>{children}</span>
    </div>
  )
}

// Código de tiempo que corre (25 fps), como en la sesión
export function Timecode({ className = '' }) {
  const [t, setT] = useState('01:00:00:00')
  useEffect(() => {
    const inicio = performance.now()
    let id
    const tick = () => {
      const f = Math.floor((performance.now() - inicio) / 40)
      const ff = f % 25, s = Math.floor(f / 25) % 60, m = Math.floor(f / 1500) % 60
      const p = n => String(n).padStart(2, '0')
      setT(`01:${p(m)}:${p(s)}:${p(ff)}`)
      id = requestAnimationFrame(tick)
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  return <span className={`font-mono tabular-nums ${className}`}>{t}</span>
}

// Forma de onda que avanza, con cabezal de reproducción
export function FormaDeOnda({ alto = 120, color = '#EEEBE5', acento = '#FF4D2E', className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let id, x0 = 0, ancho = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const medir = () => { ancho = c.clientWidth; c.width = ancho * dpr; c.height = alto * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    medir()
    const ro = new ResizeObserver(medir); ro.observe(c)
    // Envolvente tipo voz: frases con pausas
    const amp = i => {
      const frase = Math.max(0, Math.sin(i * 0.021) * 0.6 + Math.sin(i * 0.0071 + 1) * 0.5)
      const silaba = 0.45 + 0.55 * Math.abs(Math.sin(i * 0.19) * Math.sin(i * 0.053 + 2))
      const ruido = 0.75 + 0.25 * Math.sin(i * 12.9898) * Math.sin(i * 78.233)
      return Math.min(1, (0.22 + frase * 0.8) * silaba * ruido * 1.1)
    }
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto)
      const paso = 4, mitad = alto / 2, cabezal = ancho * 0.62
      for (let x = 0; x < ancho; x += paso) {
        const i = Math.floor((x + x0) / paso)
        const a = amp(i) * (mitad - 4)
        ctx.fillStyle = x < cabezal ? color : '#3A3936'
        ctx.globalAlpha = x < cabezal ? 0.9 : 0.6
        ctx.fillRect(x, mitad - a, 2, Math.max(1, a * 2))
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = acento
      ctx.fillRect(cabezal, 0, 1.5, alto)
      if (!quieto) { x0 += 0.9; id = requestAnimationFrame(dibujar) }
    }
    dibujar()
    return () => { cancelAnimationFrame(id); ro.disconnect() }
  }, [alto, color, acento])
  return <canvas ref={ref} className={`w-full block ${className}`} style={{ height: alto }} aria-hidden />
}

// Fila de índice grande que lleva a otra página
export function FilaIndice({ n, titulo, desc, to, href }) {
  const contenido = (
    <div className="grid grid-cols-[48px_1fr_auto] md:grid-cols-[90px_1.1fr_1fr_auto] gap-x-4 gap-y-2 items-center py-7 md:py-9 px-1 md:px-3">
      <span className="font-mono text-sm text-text-faint">{n}</span>
      <span className="font-display font-bold text-text-primary titulo-s md:text-[44px] md:leading-none" style={{ letterSpacing: '-0.035em' }}>{titulo}</span>
      <span className="hidden md:block text-text-muted leading-relaxed max-w-md">{desc}</span>
      <ArrowRight className="flecha text-text-muted" size={26} strokeWidth={1.5} />
      <span className="md:hidden col-start-2 col-span-2 text-text-muted text-sm leading-relaxed">{desc}</span>
    </div>
  )
  if (href) return <a href={href} target="_blank" rel="noreferrer" className="fila-indice block">{contenido}</a>
  return <Link to={to} className="fila-indice block">{contenido}</Link>
}

// Encabezado de página interior
export function CabeceraPagina({ rotulo, n, titulo, bajada, children }) {
  return (
    <section className="contenedor pt-36 md:pt-44 pb-16 md:pb-24">
      <Reveal><Rotulo n={n}>{rotulo}</Rotulo></Reveal>
      <Reveal delay={0.05}><h1 className="titulo-l mt-6 max-w-[14ch]">{titulo}</h1></Reveal>
      {bajada && <Reveal delay={0.1}><p className="text-text-muted text-lg md:text-xl leading-relaxed mt-8 max-w-2xl">{bajada}</p></Reveal>}
      {children && <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">{children}</Reveal>}
    </section>
  )
}
