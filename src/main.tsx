import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.tsx';
import Nosotros from './components/Nosotros.tsx';
import Faq from './components/Faq.tsx';
import Contacto from './components/Contacto.tsx';
import {
  EmprendedoresPage,
  MayoristasPage,
  ImportadoresPage,
  FabricasPage,
  CotizacionesPage,
  PlataformaProveedoresPage,
  NegociacionesPage,
  MarketplacePage,
  ComoFuncionaPage
} from './pages/SEOPages.tsx';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Toaster position="bottom-right" toastOptions={{ style: { background: '#111111', color: '#fff', border: '1px solid #D2FC31' } }} />
        <Routes>
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contacto" element={<Contacto />} />
          
          {/* SEO Landing Pages */}
          <Route path="/soluciones/emprendedores" element={<EmprendedoresPage />} />
          <Route path="/soluciones/mayoristas" element={<MayoristasPage />} />
          <Route path="/soluciones/importadores" element={<ImportadoresPage />} />
          <Route path="/soluciones/fabricas" element={<FabricasPage />} />
          
          <Route path="/plataforma/cotizaciones" element={<CotizacionesPage />} />
          <Route path="/plataforma/proveedores" element={<PlataformaProveedoresPage />} />
          <Route path="/plataforma/negociaciones" element={<NegociacionesPage />} />
          <Route path="/plataforma/marketplace" element={<MarketplacePage />} />
          
          <Route path="/como-funciona" element={<ComoFuncionaPage />} />

          <Route path="/*" element={<App />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
