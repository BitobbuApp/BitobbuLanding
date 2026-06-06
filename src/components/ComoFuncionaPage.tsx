import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, User, Building2, Store, Search, Handshake } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function ComoFuncionaPage() {
  const [activeTab, setActiveTab] = useState<'compradores' | 'proveedores'>('compradores');

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans">
      <Helmet>
        <title>¿Cómo Funciona Bitobbu? | Plataforma B2B Venezuela</title>
        <meta name="description" content="Descubre cómo Bitobbu conecta compradores y proveedores en Venezuela. Simple, rápido y confiable." />
      </Helmet>
      
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 md:px-8 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight mb-6 text-[#111111]">
          Encuentras, negocias y cierras. Todo en una sola plataforma.
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          De buscar proveedores a cerrar acuerdos. En minutos, no en semanas. Si alguna vez intentaste conseguir un proveedor serio en Venezuela, sabes que el proceso puede ser agotador. Bitobbu existe para que eso sea historia.
        </p>
      </section>

      {/* Tabs / Passos */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-full inline-flex">
            <button
              onClick={() => setActiveTab('compradores')}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                activeTab === 'compradores'
                  ? 'bg-white shadow-sm text-[#111111]'
                  : 'text-gray-500 hover:text-[#111111]'
              }`}
            >
              Compradores
            </button>
            <button
              onClick={() => setActiveTab('proveedores')}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                activeTab === 'proveedores'
                  ? 'bg-white shadow-sm text-[#111111]'
                  : 'text-gray-500 hover:text-[#111111]'
              }`}
            >
              Proveedores
            </button>
          </div>
        </div>

        {activeTab === 'compradores' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Crea tu cuenta', desc: 'En minutos, tu perfil de empresa está activo. No necesitas tarjeta de crédito, no hay costos ocultos.' },
              { step: '02', title: 'Explora o publica', desc: 'Navega el directorio verificado o publica lo que necesitas comprar para recibir múltiples ofertas.' },
              { step: '03', title: 'Negocia', desc: 'A través del chat, puedes afinar los detalles: precio, entrega, plazos. Todo documentado.' },
              { step: '04', title: 'Cierra y califica', desc: 'Cierras el trato, ejecutas el negocio y dejas una reseña para el ecosistema.' }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-start relative px-6 py-10 pt-16">
                <span className="absolute top-4 left-6 text-6xl font-display font-extrabold opacity-5 text-gray-900">{item.step}</span>
                <h3 className="text-xl font-bold font-display mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'proveedores' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Crea tu perfil', desc: 'Regístrate como mayorista o fábrica. Carga tu información, sector y condiciones generales.' },
              { step: '02', title: 'Sube tu catálogo', desc: 'Define cantidades mínimas, precios y condiciones. Los compradores correctos llegarán a él.' },
              { step: '03', title: 'Responde citas', desc: 'Recibe alertas sobre requerimientos de tu área y envía tus propias ofertas.' },
              { step: '04', title: 'Crece reputación', desc: 'Cada venta y reseña consolida tu nombre en el mercado mayor de Venezuela.' }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-start relative px-6 py-10 pt-16">
                <span className="absolute top-4 left-6 text-6xl font-display font-extrabold opacity-5 text-gray-900">{item.step}</span>
                <h3 className="text-xl font-bold font-display mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Tabla comparativa */}
      <section className="py-24 bg-[#012D61] text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-12 text-center">
            ¿Por qué Bitobbu es diferente?
          </h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl overflow-x-auto text-[#111111]">
            <table className="w-full text-left font-sans border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-6 font-bold text-gray-500 w-1/2 border-b border-gray-100">Lo que intentabas antes</th>
                  <th className="p-6 font-extrabold text-[#111111] w-1/2 border-b border-gray-100 bg-[#D2FC31]/10">Lo que tienes con Bitobbu</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-6 text-gray-600">Buscar proveedores en grupos de WhatsApp</td>
                  <td className="p-6 font-bold flex items-center gap-2 bg-[#D2FC31]/5"><CheckCircle2 className="text-[#012D61]" size={18} /> Directorio verificado con calificaciones reales</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <td className="p-6 text-gray-600">Llamadas sin respuesta para cotizar</td>
                  <td className="p-6 font-bold flex items-center gap-2 bg-[#D2FC31]/5"><CheckCircle2 className="text-[#012D61]" size={18} /> Cotizaciones que llegan a ti de múltiples proveedores</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-6 text-gray-600">Negociaciones informales sin registro</td>
                  <td className="p-6 font-bold flex items-center gap-2 bg-[#D2FC31]/5"><CheckCircle2 className="text-[#012D61]" size={18} /> Chat integrado con historial documentado</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <td className="p-6 text-gray-600">Incertidumbre sobre con quién tratas</td>
                  <td className="p-6 font-bold flex items-center gap-2 bg-[#D2FC31]/5"><CheckCircle2 className="text-[#012D61]" size={18} /> Perfiles completos, reseñas y transparencia total</td>
                </tr>
                <tr>
                  <td className="p-6 text-gray-600">Proceso que tarda semanas</td>
                  <td className="p-6 font-bold flex items-center gap-2 bg-[#D2FC31]/5 rounded-br-2xl"><CheckCircle2 className="text-[#012D61]" size={18} /> De publicar a cerrar: minutos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Grid 5 features al final */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-12 text-center text-[#111111]">
          Esto es lo que Bitobbu te da desde el día uno
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Directorio verificado', desc: 'Acceso a un directorio de proveedores verificados y calificados.', icon: User },
            { title: 'Cotizaciones múltiples', desc: 'Sistema inteligente con tabla comparativa de opciones.', icon: Search },
            { title: 'Marketplace B2B', desc: 'Catálogo con condiciones claras y mínimos definidos.', icon: Store },
            { title: 'Chat integrado', desc: 'Negociaciones dentro del flujo comercial principal.', icon: Handshake },
            { title: 'Historial real', desc: 'Registro de transacciones y ecosistema de reputación.', icon: Building2 },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4 border border-gray-100">
                <item.icon className="text-[#012D61]" />
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
