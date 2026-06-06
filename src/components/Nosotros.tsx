import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Menu, X, Instagram, Linkedin, Twitter, Zap, MapPin, User } from 'lucide-react';

export default function Nosotros() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#D2FC31] selection:text-[#111111] relative overflow-hidden">
      
      {/* Subtle modern gradients as requested */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#D2FC31] blur-[150px] opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#111111] blur-[150px] opacity-[0.08] rounded-full translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="pt-32 pb-24">
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#111111] font-bold text-sm tracking-widest uppercase mb-4 block">Sobre nosotros</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#111111] mb-6">
                Conectando el mercado mayorista en Venezuela
              </h1>
              <p className="text-xl text-gray-600 font-sans leading-relaxed">
                Bitobbu transforma la forma en que las empresas compran al mayor: sustituimos las cadenas de mensajes y las búsquedas interminables por una plataforma donde puedes cotizar, comparar y cerrar tratos con proveedores verificados.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 mb-20">
              <div className="bg-white border border-gray-100 p-10 rounded-3xl shadow-[0_10px_30px_rgba(1,45,97,0.04)] hover:shadow-[0_20px_50px_rgba(1,45,97,0.08)] transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D2FC31]/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                <h4 className="font-bold text-[#111111] text-2xl mb-4 flex items-center gap-3"><Zap size={24} className="text-[#111111]" /> Nuestra Misión</h4>
                <p className="text-gray-600 font-sans text-lg leading-relaxed">Democratizar el acceso al mercado mayorista venezolano, permitiendo que cualquier empresa —sin importar su tamaño— pueda comprar directo a fabricantes y distribuidores certificados, con total transparencia y sin barreras.</p>
              </div>
              <div className="bg-white border border-gray-100 p-10 rounded-3xl shadow-[0_10px_30px_rgba(1,45,97,0.04)] hover:shadow-[0_20px_50px_rgba(1,45,97,0.08)] transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#111111]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                <h4 className="font-bold text-[#111111] text-2xl mb-4 flex items-center gap-3"><MapPin size={24} className="text-[#111111]" /> Nuestra Visión</h4>
                <p className="text-gray-600 font-sans text-lg leading-relaxed">Ser la plataforma de referencia del comercio mayorista B2B en Venezuela, donde cada transacción entre compradores y proveedores ocurra de forma simple, confiable y eficiente.</p>
              </div>
            </div>

            <div className="bg-[#111111] rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden isolate shadow-[0_25px_60px_rgba(1,45,97,0.1)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D2FC31]/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">Únete a la transformación B2B</h2>
              <p className="text-gray-400 font-sans text-lg lg:text-xl max-w-2xl mx-auto mb-10">Simplifica tu abastecimiento, accede a mejores precios y haz negocios con seguridad desde una única plataforma diseñada para ti.</p>
              <button 
                onClick={() => navigate('/')} 
                className="h-14 px-10 flex items-center justify-center bg-[#D2FC31] text-[#111111] text-lg font-bold rounded-xl hover:bg-[#bce427] transition-all duration-300 ease-in-out mx-auto shadow-[0_10px_40px_rgba(1,45,97,0.06)]"
              >
                Crear cuenta gratis
              </button>
            </div>
          </section>
        </main>

        {/* 10. FOOTER */}
        <Footer />
      </div>
    </div>
  );
}
