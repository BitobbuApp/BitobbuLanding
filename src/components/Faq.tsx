import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { Menu, X, Instagram, Linkedin, Twitter, Search, Factory, User } from 'lucide-react';

export default function Faq() {
  const [openFaq, setOpenFaq] = useState<string | null>('comp1');
  const navigate = useNavigate();

  const faqsCompradores = [
    { id: 'comp1', q: '¿Bitobbu tiene algún costo?', a: 'No. La plataforma es completamente gratuita para compradores.' },
    { id: 'comp2', q: '¿Cómo sé que los proveedores son confiables?', a: 'Todos pasan por un proceso de verificación. Solo aparecen proveedores certificados.' },
    { id: 'comp3', q: '¿Para qué tipo de empresa está pensada?', a: 'Para cualquier empresa o emprendedor en Venezuela que compre productos al mayor.' },
    { id: 'comp4', q: '¿Bitobbu actúa como intermediario?', a: 'No. La negociación y el pago se acuerdan directamente entre las partes.' },
    { id: 'comp5', q: '¿Cuándo estará disponible la plataforma?', a: 'Estamos en fase de lanzamiento. Regístrate para acceso prioritario.' },
  ];

  const faqsProveedores = [
    { id: 'prov1', q: '¿Cómo me registro como proveedor?', a: 'Completa el formulario de aplicación. El equipo de Bitobbu valida tu empresa antes de activar tu perfil.' },
    { id: 'prov2', q: '¿Qué tipo de empresas pueden registrarse?', a: 'Fábricas, distribuidores y mayoristas con operaciones activas en Venezuela.' },
    { id: 'prov3', q: '¿Tiene algún costo publicar mis productos?', a: 'Actualmente el acceso es gratuito durante la fase de lanzamiento.' },
    { id: 'prov4', q: '¿Puedo gestionar mis precios y condiciones?', a: 'Sí. Tú controlas tu catálogo, precios, stock y condiciones de venta en todo momento.' },
    { id: 'prov5', q: '¿Cómo recibo las solicitudes de los compradores?', a: 'Te llegan directamente a tu panel con los detalles del comprador y lo que necesita.' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#D2FC31] selection:text-[#111111] relative overflow-hidden">
      
      {/* Subtle modern gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D2FC31] blur-[150px] opacity-[0.08] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#111111] blur-[150px] opacity-[0.05] rounded-full -translate-x-1/3"></div>
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="pt-32 pb-24">
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative bg-transparent"
          >
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-6 text-[#111111]">Preguntas frecuentes</h1>
              <p className="text-xl text-gray-600 font-sans">
                Resuelve todas tus dudas sobre el funcionamiento de Bitobbu, ya sea que quieras comprar o vender.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold font-display text-[#111111] mb-6 flex items-center gap-3">
                  <Search size={24} /> Para compradores
                </h3>
                <div className="space-y-4">
                  {faqsCompradores.map((faq) => (
                    <motion.div 
                      key={faq.id} 
                      whileHover={{ scale: 1.01 }}
                      className="border border-gray-100 hover:border-[#111111]/30 rounded-xl overflow-hidden bg-white shadow-[0_10px_30px_rgba(1,45,97,0.04)] transition-all duration-300"
                    >
                      <button 
                        onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                        className="w-full text-left p-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-300 ease-in-out"
                      >
                        <span className="font-bold text-lg pr-4 text-[#111111]">{faq.q}</span>
                        <ChevronIcon isOpen={openFaq === faq.id} className="text-[#111111]" />
                      </button>
                      {openFaq === faq.id && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-5 pt-0 text-gray-600 font-sans leading-relaxed border-t border-gray-100 mt-2 bg-white"
                        >
                          <p className="pt-3">{faq.a}</p>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold font-display text-[#111111] mb-6 flex items-center gap-3">
                  <Factory size={24} /> Para proveedores
                </h3>
                <div className="space-y-4">
                  {faqsProveedores.map((faq) => (
                    <motion.div 
                      key={faq.id} 
                      whileHover={{ scale: 1.01 }}
                      className="border border-gray-100 hover:border-[#111111]/30 rounded-xl overflow-hidden bg-white shadow-[0_10px_30px_rgba(1,45,97,0.04)] transition-all duration-300"
                    >
                      <button 
                        onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                        className="w-full text-left p-5 flex justify-between items-center hover:bg-gray-50 transition-colors duration-300 ease-in-out"
                      >
                        <span className="font-bold text-lg pr-4 text-[#111111]">{faq.q}</span>
                        <ChevronIcon isOpen={openFaq === faq.id} className="text-[#111111]" />
                      </button>
                      {openFaq === faq.id && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-5 pt-0 text-gray-600 font-sans leading-relaxed border-t border-gray-100 mt-2 bg-white"
                        >
                          <p className="pt-3">{faq.a}</p>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        </main>

        <footer className="bg-[#111111] pt-16 pb-8 border-t border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-12">
              <div className="md:col-span-2">
                <Link to="/" className="flex items-center gap-2 mb-6 cursor-pointer">
                  <div className="w-2.5 h-2.5 bg-[#D2FC31] rounded-full mt-1 mb-1"></div>
                  <span className="text-2xl font-extrabold font-display tracking-tight text-white">Bitobbu</span>
                </Link>
                <p className="text-gray-400 font-sans max-w-sm">Conectamos empresas con fábricas, distribuidores y mayoristas certificados en Venezuela.</p>
              </div>
              
              <div>
                <h4 className="font-bold text-white mb-4">Plataforma</h4>
                <ul className="space-y-3">
                  <li><Link to="/nosotros" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Nosotros</Link></li>
                  <li><Link to="/" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Cómo funciona</Link></li>
                  <li><Link to="/" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Ser proveedor</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4">Soporte</h4>
                <ul className="space-y-3">
                  <li><Link to="/faq" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Preguntas frecuentes</Link></li>
                  <li><Link to="/contacto" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Contacto</Link></li>
                  <li><a href="#" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Términos legales</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 font-sans text-sm">© {new Date().getFullYear()} Bitobbu. Hecho en Venezuela 🇻🇪</p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D2FC31] hover:text-[#111111] transition-colors duration-300 ease-in-out">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D2FC31] hover:text-[#111111] transition-colors duration-300 ease-in-out">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D2FC31] hover:text-[#111111] transition-colors duration-300 ease-in-out">
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ChevronIcon({ isOpen, className }: { isOpen: boolean, className?: string }) {
  return (
    <svg 
      className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${className || 'text-[#D2FC31]'}`} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}
