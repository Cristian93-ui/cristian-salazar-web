import { ArrowRight } from 'lucide-react'
import { Reveal, Rotulo, CabeceraPagina, FormaDeOnda } from '../components/ui'
import { whatsapp } from '../data/sitio'
import logoFreemium from '../assets/logos/logo-freemium.svg'

const servicios = [
  { t: 'Producción de podcast', d: 'Edición completa de cada episodio: limpieza, música de entrada y salida, efectos, master y exportación para todas las plataformas.' },
  { t: 'Edición de audio y video', d: 'Episodios y cortes para YouTube, Reels e Instagram, con subtítulos y miniaturas.' },
  { t: 'Grabación en estudio', d: 'Estudio profesional en CDMX gracias a la alianza con Freemium Studio: locución, podcast, demos y narración.' },
  { t: 'Marketing con Freemium', d: 'Estrategia en redes, contenido, fotografía, video y diseño para marcas y creadores.' },
]

export default function EstudioPage() {
  return (
    <main>
      <CabeceraPagina n="04" rotulo="Estudio y podcast" titulo={<>Tu podcast, <span className="serif font-normal text-rec">sonando</span> como debe.</>}
        bajada="Grabación, edición, mezcla y contenido. Solo o en alianza con Freemium Studio: el equipo creativo completo que tu marca necesita.">
        <a href={whatsapp('Hola Cristian, quiero producir mi podcast.')} target="_blank" rel="noreferrer" className="btn-rec">Producir mi podcast <ArrowRight size={16} /></a>
      </CabeceraPagina>

      <section className="contenedor pb-24 md:pb-32">
        <div className="grid md:grid-cols-2 border-t border-border-dim">
          {servicios.map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 0.06} className={`py-10 border-b border-border-dim ${i % 2 ? 'md:pl-10 md:border-l' : 'md:pr-10'}`}>
              <span className="font-mono text-xs text-text-faint">0{i + 1}</span>
              <h2 className="titulo-s mt-3">{s.t}</h2>
              <p className="text-text-muted leading-relaxed mt-4 max-w-md">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border-dim bg-surface/40 overflow-hidden">
        <div className="contenedor py-24 md:py-32 grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
          <div>
            <Reveal><Rotulo n="A">En activo</Rotulo></Reveal>
            <Reveal delay={0.05}><h2 className="titulo-l mt-6">Incorrecto</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="text-text-muted text-lg leading-relaxed mt-6 max-w-md">
                Podcast de <span className="text-text-primary">Enzo Fortuni y Carlos Tobón</span>, con <span className="text-text-primary">Cristina Hernández</span>.
                Produzco el audio de cada episodio: edición, mezcla, diseño sonoro y miniaturas.
              </p>
              <p className="font-mono text-xs text-text-faint mt-8">PRODUCCIÓN MENSUAL · EPISODIOS SEMANALES</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="panel p-6">
            <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
              <span>EP · MEZCLA FINAL</span><span className="flex items-center gap-2"><span className="punto-rec" /> −14 LUFS</span>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              {['Enzo', 'Carlos', 'Cristina', 'Música'].map((n, i) => (
                <div key={n} className="grid grid-cols-[70px_1fr] items-center gap-3">
                  <span className="text-xs text-text-muted">{n}</span>
                  <div className="h-10 rounded-md bg-bg border border-border-dim overflow-hidden"><FormaDeOnda alto={40} color={i === 3 ? '#9CA5B4' : '#EEEBE5'} /></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contenedor py-24 md:py-32 grid md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">
        <Reveal><img src={logoFreemium} alt="Freemium Studio" className="h-10 md:h-14 w-auto opacity-90" /></Reveal>
        <Reveal delay={0.05}>
          <Rotulo n="B">Alianza</Rotulo>
          <p className="text-xl md:text-2xl leading-snug mt-5 max-w-2xl" style={{ letterSpacing: '-0.015em' }}>
            Con Freemium Studio sumamos estudio de grabación en CDMX, fotografía, video y estrategia de redes. Tú llegas con la idea; salimos con el episodio publicado.
          </p>
        </Reveal>
      </section>
    </main>
  )
}
