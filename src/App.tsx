import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop }  from './components/ScrollToTop'
import HomePage           from './pages/HomePage'
import EnvioPaquetes      from './pages/servicios/EnvioPaquetes'
import EnvioMedicamentos  from './pages/servicios/EnvioMedicamentos'
import Agentes            from './pages/servicios/Agentes'
import Empresas           from './pages/servicios/Empresas'
import Destinos           from './pages/Destinos'
import ComoFunciona       from './pages/ComoFunciona'
import SobreNosotros      from './pages/SobreNosotros'
import Contacto           from './pages/Contacto'
import Blog               from './pages/Blog'
import BlogPost           from './pages/BlogPost'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/"                                element={<HomePage />}           />
        <Route path="/servicios/envio-paquetes"        element={<EnvioPaquetes />}      />
        <Route path="/servicios/envio-medicamentos"    element={<EnvioMedicamentos />}  />
        <Route path="/servicios/agentes"               element={<Agentes />}            />
        <Route path="/servicios/empresas"              element={<Empresas />}           />
        <Route path="/destinos"                        element={<Destinos />}           />
        <Route path="/como-funciona"                   element={<ComoFunciona />}       />
        <Route path="/sobre-nosotros"                  element={<SobreNosotros />}      />
        <Route path="/contacto"                        element={<Contacto />}           />
        <Route path="/blog"                            element={<Blog />}               />
        <Route path="/blog/:slug"                      element={<BlogPost />}           />
      </Routes>
    </BrowserRouter>
  )
}
