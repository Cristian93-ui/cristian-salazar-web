import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="pt-[68px] min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-6">
        <div className="font-mono text-8xl font-bold text-text-faint mb-6">404</div>
        <h1 className="text-text-primary text-2xl font-semibold mb-4">Página no encontrada</h1>
        <p className="text-text-muted mb-8">Esta URL no existe o fue movida.</p>
        <Link to="/" className="btn-primary">Volver al inicio</Link>
      </div>
    </main>
  )
}
