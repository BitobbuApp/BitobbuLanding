import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import { Menu, X, Instagram, Linkedin, Twitter, Mail, Phone, User } from 'lucide-react';

export default function Contacto() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('¡Formulario enviado! Te contactaremos pronto.');
  };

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
            className="relative py-12 overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#111111] mb-6 leading-tight">
                  ¿Quieres ver Bitobbu en acción?
                </h1>
                <p className="text-xl text-gray-600 font-sans mb-10 max-w-md">
                  Agenda una demostración o completa el formulario y te contactamos a la brevedad.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-700 font-sans text-lg">
                    <Mail className="text-[#111111]" /> soporte@bitobbu.com
                  </div>
                  <div className="flex items-center gap-4 text-gray-700 font-sans text-lg">
                    <Phone className="text-[#111111]" /> +58 (412) 000-0000
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_10px_30px_rgba(1,45,97,0.04)] border border-gray-100 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#111111] to-transparent opacity-50"></div>
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5 flex flex-col">
                      <label className="text-[14px] font-sans text-[#111111]">Nombre</label>
                      <input type="text" className="w-full h-12 bg-white border border-gray-100 rounded-xl px-4 text-[#111111] text-[16px] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D2FC31]/30 transition-all duration-300 ease-in-out font-sans" placeholder="Tu nombre" />
                    </div>
                    <div className="space-y-1.5 flex flex-col">
                      <label className="text-[14px] font-sans text-[#111111]">Apellido</label>
                      <input type="text" className="w-full h-12 bg-white border border-gray-100 rounded-xl px-4 text-[#111111] text-[16px] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D2FC31]/30 transition-all duration-300 ease-in-out font-sans" placeholder="Tu apellido" />
                    </div>
                  </div>
                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-[14px] font-sans text-[#111111]">Correo electrónico</label>
                    <input type="email" className="w-full h-12 bg-white border border-gray-100 rounded-xl px-4 text-[#111111] text-[16px] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D2FC31]/30 transition-all duration-300 ease-in-out font-sans" placeholder="correo@empresa.com" />
                  </div>
                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-[14px] font-sans text-[#111111]">Teléfono</label>
                    <input type="tel" className="w-full h-12 bg-white border border-gray-100 rounded-xl px-4 text-[#111111] text-[16px] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D2FC31]/30 transition-all duration-300 ease-in-out font-sans" placeholder="+58" />
                  </div>
                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-[14px] font-sans text-[#111111]">Sector o Industria</label>
                    <select className="w-full h-12 bg-white border border-gray-100 rounded-xl px-4 text-[#111111] text-[16px] focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#D2FC31]/30 transition-all duration-300 ease-in-out font-sans appearance-none">
                      <option value="">Selecciona una opción</option>
                      <option value="alimentos">Alimentos y bebidas</option>
                      <option value="textiles">Textiles</option>
                      <option value="construccion">Materiales de construcción</option>
                      <option value="industriales">Insumos industriales</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="w-full h-14 mt-4 flex items-center justify-center bg-[#D2FC31] text-[#111111] text-[16px] font-bold rounded-xl hover:bg-[#bce427] transition-all duration-300 ease-in-out font-sans"
                  >
                    Solicitar demo
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </motion.section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
