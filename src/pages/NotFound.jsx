import { Link } from 'react-router-dom'
import { Rotulo } from '../components/ui'

export default function NotFound() {
  return (
    <main className="contenedor pt-40 pb-24 min-h-[70vh]">
      <Rotulo n="404">Sin señal</Rotulo>
      <h1 className="titulo-l mt-6">Aquí no hay <span className="serif font-normal text-rec">nada</span> grabado.</h1>
      <Link to="/" className="btn-primary mt-10">Volver al inicio</Link>
    </main>
  )
}
