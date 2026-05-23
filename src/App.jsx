import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar      from './components/Navbar'
import Footer      from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home       from './pages/Home'
import AudioPage  from './pages/Audio'
import DigitalPage from './pages/Digital'
import EstudioPage from './pages/Estudio'
import ContactoPage from './pages/Contacto'
import ProyectosPage from './pages/Proyectos'
import NotFound   from './pages/NotFound'

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#080810' }}>
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/audio"      element={<AudioPage />} />
          <Route path="/digital"    element={<DigitalPage />} />
          <Route path="/estudio"    element={<EstudioPage />} />
          <Route path="/contacto"   element={<ContactoPage />} />
          <Route path="/proyectos"  element={<ProyectosPage />} />
          <Route path="*"           element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
