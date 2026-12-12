import logoManu      from '../assets/logos/logo-manu-moreno-horiz.svg'
import logoPulso     from '../assets/logos/logo-pulso-creativo.svg'
import logoLoyal     from '../assets/logos/logo-loyal.png'
import logoFreemium  from '../assets/logos/logo-freemium.svg'

const logos = [
  { src: logoManu,     alt: 'Manu Moreno',      label: 'Latin Grammy Winner' },
  { src: logoPulso,    alt: 'Pulso Creativo',   label: 'Podcast Producer' },
  { src: logoFreemium, alt: 'Freemium Studio',  label: 'Studio Alliance' },
  { src: logoLoyal,    alt: 'Loyal Transportation', label: 'Web Client' },
  // duplicates for infinite scroll
  { src: logoManu,     alt: 'Manu Moreno',      label: 'Latin Grammy Winner' },
  { src: logoPulso,    alt: 'Pulso Creativo',   label: 'Podcast Producer' },
  { src: logoFreemium, alt: 'Freemium Studio',  label: 'Studio Alliance' },
  { src: logoLoyal,    alt: 'Loyal Transportation', label: 'Web Client' },
]

export default function CredentialStrip() {
  return (
    <div className="relative overflow-hidden py-12">
      {/* fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #07090E, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #07090E, transparent)' }} />

      <div className="flex animate-scroll-left" style={{ width: 'max-content' }}>
        {logos.map((l, i) => (
          <div
            key={i}
            className="logo-strip-item flex flex-col items-center gap-2 mx-12 shrink-0"
          >
            <img src={l.src} alt={l.alt} className="object-contain" style={{ maxHeight: 28, width: 'auto' }} />
            <span className="section-label" style={{ fontSize: 9 }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
