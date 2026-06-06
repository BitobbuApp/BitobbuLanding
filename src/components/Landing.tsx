import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import {
  ArrowRight,
  Sprout,
  Warehouse,
  Package,
  Factory,
  Receipt,
  BookUser,
  MessageSquare,
  LayoutGrid,
  Clock,
  Check,
  X,
  ShieldCheck,
  Play,
  Zap,
  LockOpen
} from 'lucide-react';

interface LandingProps {
  onLogin?: () => void;
}

function StatCounter({ end, prefix = "", suffix = "", label }: { end: number, prefix?: string, suffix?: string, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center px-4">
      <p className="text-2xl md:text-3xl font-medium font-display text-[#111111]">
        {prefix}{Math.floor(count).toLocaleString('es-VE').replace(',', '.')}{suffix}
      </p>
      <p className="text-[13px] text-gray-500 font-sans mt-1">
        {label}
      </p>
    </div>
  );
}

export default function Landing({ onLogin }: LandingProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans">
      <Navbar onLogin={onLogin} />

      {/* Sección 1 — Hero */}
      <section className="min-h-[520px] w-full flex items-center justify-center pt-32 pb-8 md:pt-36 md:pb-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 px-5 md:px-12 items-center">
          
          {/* Columna Izquierda — Copy */}
          <div className="flex flex-col items-start text-left w-full">
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-sm font-medium text-gray-500 tracking-tight">Marketplace B2B · Venezuela</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[32px] md:text-[42px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111] mb-5 w-full"
            >
              El marketplace B2B<br />
              que Venezuela<br />
              <span className="text-gray-400">estaba esperando.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-[15px] leading-[1.65] text-gray-500 max-w-[400px] mb-8"
            >
              Conecta con proveedores verificados, cotiza sin llamadas y cierra negocios en una sola plataforma. Sin intermediarios, sin incertidumbre.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto mb-8"
            >
              <Link to="/registro" className="group w-full sm:w-auto inline-flex items-center justify-center bg-[#D2FC31] text-[#111111] px-5 py-2.5 rounded-md text-[14px] font-medium transition-all duration-200 hover:opacity-85 active:scale-95">
                Registrarse gratis <ArrowRight size={16} className="ml-1.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <Link to="/como-funciona" className="group w-full sm:w-auto inline-flex items-center justify-center bg-transparent border border-gray-200 text-gray-500 px-[18px] py-2.5 rounded-md text-[14px] transition-all duration-200 hover:border-[#D2FC31] hover:text-[#111111] active:scale-95">
                <Play fill="currentColor" size={14} className="mr-2" />
                Ver cómo funciona
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 text-[12px] text-gray-400"
            >
              <div className="flex items-center">
                <ShieldCheck size={14} className="mr-1.5" />
                Sin tarjeta de crédito
              </div>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <div className="flex items-center">
                <Zap size={14} className="mr-1.5" />
                Acceso inmediato
              </div>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <div className="hidden sm:flex items-center">
                <LockOpen size={14} className="mr-1.5" />
                Gratis para empezar
              </div>
            </motion.div>
          </div>

          {/* Columna Derecha — UI Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative w-full"
          >
            {/* Notificación flotante */}
            <motion.div 
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: "-50%" }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="absolute top-0 right-0 z-10 hidden md:flex bg-white border border-gray-100 rounded-md shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] p-2 items-center gap-3"
            >
              <div className="w-[28px] h-[28px] bg-green-50 rounded flex items-center justify-center shrink-0">
                <Check size={14} className="text-green-600" />
              </div>
              <div>
                <p className="text-[12px] font-medium text-[#111111] leading-tight">3 cotizaciones recibidas</p>
                <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Papel bond A4 · hace 2 min</p>
              </div>
            </motion.div>

            <div className="flex flex-col gap-2.5 relative z-0">
              
              {/* Card 1 — Cotizaciones */}
              <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400 block mb-0.5">Cotizaciones recibidas</span>
                    <span className="text-[12px] text-gray-500">Papel bond A4 · 500 resmas</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-green-50 px-2 py-1 rounded text-[10px] font-medium text-green-700">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                    </span>
                    En vivo
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-50 rounded-md p-2.5 flex flex-col justify-between h-full">
                    <p className="text-[11px] font-medium text-[#111111] mb-1">Distrib. Norte</p>
                    <div>
                      <p className="text-[14px] font-bold text-[#111111] leading-none mb-1">$4.20</p>
                      <p className="text-[10px] text-gray-500 leading-none">c/u · 5 días</p>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-green-200 rounded-md p-2.5 flex flex-col justify-between h-full relative shadow-[0_2px_8px_-2px_rgba(74,222,128,0.15)]">
                    <span className="absolute -top-1.5 left-2 bg-green-100 text-green-700 text-[9px] font-bold uppercase px-1 rounded-sm">Mejor oferta</span>
                    <p className="text-[11px] font-medium text-[#111111] mt-1 mb-1">Papelería VE</p>
                    <div>
                      <p className="text-[14px] font-bold text-[#111111] leading-none mb-1">$3.80</p>
                      <p className="text-[10px] text-gray-500 leading-none">c/u · 3 días</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-md p-2.5 flex flex-col justify-between h-full">
                    <p className="text-[11px] font-medium text-[#111111] mb-1">Suministros CCS</p>
                    <div>
                      <p className="text-[14px] font-bold text-[#111111] leading-none mb-1">$4.50</p>
                      <p className="text-[10px] text-gray-500 leading-none">c/u · 7 días</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2 — Directorio */}
              <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">Proveedores verificados</span>
                  <span className="text-[11px] font-medium text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">Ver todos →</span>
                </div>

                <div className="flex flex-col">
                  {/* Fila 1 */}
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-[28px] h-[28px] bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-[10px] font-bold">DV</div>
                      <div>
                        <p className="text-[12px] font-medium text-[#111111] leading-tight">Distribuidora Vargas</p>
                        <p className="text-[11px] text-gray-400 leading-tight">Papelería · Caracas</p>
                      </div>
                    </div>
                    <div className="text-[10px] font-medium text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      ★ 4.9
                    </div>
                  </div>
                  {/* Fila 2 */}
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-[28px] h-[28px] bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-[10px] font-bold">IM</div>
                      <div>
                        <p className="text-[12px] font-medium text-[#111111] leading-tight">Importex Maracaibo</p>
                        <p className="text-[11px] text-gray-400 leading-tight">Insumos · Maracaibo</p>
                      </div>
                    </div>
                    <div className="text-[10px] font-medium text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      ★ 4.7
                    </div>
                  </div>
                  {/* Fila 3 */}
                  <div className="flex justify-between items-center py-2">
                    <div className="flex items-center gap-3">
                      <div className="w-[28px] h-[28px] bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-[10px] font-bold">TN</div>
                      <div>
                        <p className="text-[12px] font-medium text-[#111111] leading-tight">TechNorte</p>
                        <p className="text-[11px] text-gray-400 leading-tight">Tecnología · Valencia</p>
                      </div>
                    </div>
                    <div className="text-[10px] font-medium text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      ★ 4.8
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* Sección 2 — Prueba social / métricas */}
      <motion.section 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="bg-gray-50 py-12 border-y border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200">
            <StatCounter end={500} prefix="+" label="Proveedores registrados" />
            <StatCounter end={1200} prefix="+" label="Compradores activos" />
            <StatCounter end={3400} prefix="+" label="Cotizaciones procesadas" />
            <StatCounter end={12} label="Estados de Venezuela" />
          </div>
        </div>
      </motion.section>

      {/* Sección 3 — Para quién es Bitobbu */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
            Bitobbu es para ti, sin importar en qué lado estás
          </h2>
          <p className="text-lg text-gray-600 font-sans">
            Ya seas el que compra o el que vende, aquí encuentras lo que necesitas para crecer.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              icon: Sprout,
              title: "Emprendedores",
              desc: "Encuentra proveedores verificados y compra al mayor desde el primer mes de tu negocio.",
              link: "/soluciones/emprendedores"
            },
            {
              icon: Warehouse,
              title: "Mayoristas",
              desc: "Llega a más compradores calificados sin depender de intermediarios ni de tu red de contactos.",
              link: "/soluciones/mayoristas"
            },
            {
              icon: Package,
              title: "Importadores",
              desc: "Coloca tu mercancía más rápido con un canal B2B eficiente que atrae compradores activos.",
              link: "/soluciones/importadores"
            },
            {
              icon: Factory,
              title: "Fábricas",
              desc: "Digitaliza tu canal de distribución B2B y establece acuerdos comerciales a largo plazo.",
              link: "/soluciones/fabricas"
            }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.1 }}
              className="group bg-white border border-gray-100 p-6 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg flex flex-col items-start"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 border border-gray-100 transition-colors duration-200 group-hover:bg-[#D2FC31]/20 group-hover:border-[#D2FC31]">
                <item.icon size={24} className="text-[#111111] transition-transform duration-200 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3 text-[#111111]">
                {item.title}
              </h3>
              <p className="text-[15px] text-gray-600 font-sans mb-6 leading-relaxed flex-grow">
                {item.desc}
              </p>
              <Link to={item.link} className="text-[#111111] font-bold text-[15px] flex items-center group/link">
                Ver solución <ArrowRight size={16} className="ml-1 transition-transform duration-200 group-hover/link:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sección 4 — Cómo funciona (preview) */}
      <section className="bg-gray-50 py-24 overflow-hidden">
        <div className="px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full md:w-[40%] flex flex-col items-start"
          >
            <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
              En tres pasos, tu negocio está conectado
            </h2>
            <p className="text-lg text-gray-600 font-sans mb-8">
              Sin curva de aprendizaje. Sin configuraciones complejas. Entras y empiezas a trabajar.
            </p>
            <Link to="/como-funciona" className="group h-12 px-6 inline-flex items-center justify-center border border-gray-300 text-[#111111] bg-white text-base font-bold rounded-xl transition-all duration-150 ease-out hover:bg-gray-100 active:scale-95">
              Ver proceso completo <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <div className="w-full md:w-[60%] flex flex-col gap-8 relative">
            <div className="absolute left-6 top-6 bottom-6 w-px bg-gray-200 hidden md:block">
              <motion.div 
                className="w-full bg-[#111111] origin-top" 
                initial={{ scaleY: 0 }} 
                whileInView={{ scaleY: 1 }} 
                transition={{ duration: 1, ease: "easeOut" }} 
                viewport={{ once: true, margin: "-100px" }}
              />
            </div>
            {[
              {
                num: "1",
                title: "Crea tu cuenta gratis",
                desc: "En minutos tu perfil está activo. Sin costo, sin tarjeta. Acceso inmediato a todo el ecosistema.",
                activePing: true
              },
              {
                num: "2",
                title: "Publica lo que necesitas o lo que ofreces",
                desc: "Compradores publican sus necesidades. Proveedores publican su catálogo. La plataforma hace el match.",
                activePing: false
              },
              {
                num: "3",
                title: "Negocia y cierra el trato",
                desc: "El chat de negociaciones integrado es donde los acuerdos se concretan. Todo queda documentado.",
                activePing: false
              }
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
                className="flex items-start gap-6"
              >
                <div className="relative shrink-0 z-10 bg-gray-50">
                  {step.activePing && (
                    <span className="absolute inset-0 rounded-full animate-ping opacity-30 bg-[#D2FC31]" />
                  )}
                  <div className="relative w-12 h-12 shrink-0 bg-[#D2FC31] text-[#111111] rounded-full flex items-center justify-center font-bold text-xl font-display shadow-sm">
                    {step.num}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display mb-2 text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 font-sans text-base leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección 5 — Features de plataforma */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
            Todo lo que necesitas para comprar y vender bien
          </h2>
          <p className="text-lg text-gray-600 font-sans">
            Cuatro funcionalidades que resuelven los problemas reales del comercio B2B en Venezuela.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              icon: Receipt,
              title: "Cotizaciones",
              desc: "Publica lo que necesitas y recibe ofertas de múltiples proveedores. Compáralas en una tabla y elige la mejor. Sin llamadas, sin búsquedas.",
              linkText: "Cómo funciona",
              link: "/plataforma/cotizaciones"
            },
            {
              icon: BookUser,
              title: "Directorio de proveedores",
              desc: "Reseñas reales, calificaciones, sector y ubicación. Sabes con quién tratas antes de escribirles. La guía definitiva para emprender sin riesgo.",
              linkText: "Ver directorio",
              link: "/plataforma/proveedores"
            },
            {
              icon: MessageSquare,
              title: "Negociaciones",
              desc: "Un chat integrado donde acuerdas términos, precios y condiciones. Todo queda documentado. Donde las conversaciones se convierten en negocios.",
              linkText: "Ver negociaciones",
              link: "/plataforma/negociaciones"
            },
            {
              icon: LayoutGrid,
              title: "Marketplace B2B",
              desc: "El catálogo mayorista más completo de Venezuela. Productos con condiciones claras, mínimos definidos y proveedores verificados. Todo en un solo lugar.",
              linkText: "Explorar marketplace",
              link: "/plataforma/marketplace"
            }
          ].map((feature, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              className="group bg-white border border-gray-100 p-8 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg flex flex-col items-start"
            >
              <div className="w-[36px] h-[36px] bg-[#111111] rounded-lg flex items-center justify-center mb-6 transition-colors duration-200 group-hover:bg-[#012D61]">
                <feature.icon size={20} className="text-[#D2FC31] transition-transform duration-200 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3 text-[#111111]">
                {feature.title}
              </h3>
              <p className="text-base text-gray-600 font-sans mb-6 leading-relaxed flex-grow">
                {feature.desc}
              </p>
              <Link to={feature.link} className="text-[#111111] font-bold text-[15px] flex items-center group/link">
                {feature.linkText} <ArrowRight size={16} className="ml-1 transition-transform duration-200 group-hover/link:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sección 6 — Antes vs. ahora */}
      <section className="bg-gray-50 py-24 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
              Así era antes. Así es con Bitobbu.
            </h2>
            <p className="text-lg text-gray-600 font-sans">
              Todo lo que costaba tiempo y dinero, simplificado en una plataforma.
            </p>
          </motion.div>
          
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            {/* Cabeceras de tabla */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-gray-200 bg-gray-50">
              <div className="p-6 md:p-8 flex items-center gap-3 md:border-r border-gray-200">
                <Clock className="text-gray-400" size={24} />
                <h3 className="text-xl font-bold text-gray-500 font-display">Sin Bitobbu</h3>
              </div>
              <div className="p-6 md:p-8 flex items-center gap-3">
                <Check className="text-green-600" size={24} />
                <h3 className="text-xl font-bold text-green-700 font-display">Con Bitobbu</h3>
              </div>
            </div>
            
            {/* Filas */}
            <div className="divide-y divide-gray-100">
              {[
                { 
                  antes: "Buscar proveedores en grupos de WhatsApp sin saber si son confiables", 
                  despues: "Directorio verificado con calificaciones y reseñas de compradores reales" 
                },
                { 
                  antes: "Llamadas sin respuesta para pedir un precio que cambia al día siguiente", 
                  despues: "Las cotizaciones llegan a ti: múltiples ofertas comparadas en una tabla" 
                },
                { 
                  antes: "Negociar por mensaje sin que nada quede por escrito", 
                  despues: "Chat integrado donde los acuerdos quedan documentados en la plataforma" 
                },
                { 
                  antes: "No saber si el proveedor es serio hasta que ya pagaste", 
                  despues: "Historial de transacciones y reputación construida antes de comprometerte" 
                },
                { 
                  antes: "Semanas entre la búsqueda y el cierre del pedido", 
                  despues: "De publicar tu necesidad a recibir ofertas: en minutos, no en semanas" 
                }
              ].map((row, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
                  className="grid grid-cols-1 md:grid-cols-2"
                >
                  <div className="p-6 md:p-8 flex items-start gap-4 md:border-r border-gray-100">
                    <X className="text-red-500 shrink-0 mt-0.5" size={20} />
                    <p className="text-gray-600 font-sans text-base">{row.antes}</p>
                  </div>
                  <div className="p-6 md:p-8 flex items-start gap-4 bg-green-50/30">
                    <Check className="text-green-600 shrink-0 mt-0.5" size={20} />
                    <p className="text-[#111111] font-medium font-sans text-base">{row.despues}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sección 7 — Testimonios (Comentado para lanzamiento) */}
      {/* 
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-6 text-[#111111]">
            Lo que dicen nuestros usuarios
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-gray-600 italic mb-6">"Texto del testimonio aquí..."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold">AB</div>
              <div>
                <p className="font-bold text-[#111111]">Nombre Apellido</p>
                <p className="text-sm text-gray-500">Ciudad</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      */}

      {/* Sección 8 — CTA final */}
      <motion.section 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="py-32 px-4 md:px-8 text-center max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-6 text-[#111111]">
          Ya sabes lo que Bitobbu puede hacer por tu negocio.
        </h1>
        <p className="text-xl text-gray-600 font-sans mb-10">
          El primer paso es gratis. El segundo es crecer.
        </p>
        
        <Link to="/registro" className="group h-16 px-10 inline-flex items-center justify-center bg-[#D2FC31] text-[#111111] text-lg font-bold rounded-xl transition-all duration-150 ease-out hover:brightness-105 active:scale-95 active:brightness-95 shadow-md hover:shadow-lg mb-4">
          Registrarse gratis <ArrowRight size={20} className="ml-2 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        
        <p className="text-sm font-sans text-gray-500 mb-10">
          Sin costo para empezar · Sin tarjeta de crédito · Acceso inmediato
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2 text-sm font-medium text-[#111111]">
            <ShieldCheck size={18} className="text-[#012D61]" />
            Proveedores verificados
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#111111]">
            <Receipt size={18} className="text-[#012D61]" />
            Cotizaciones comparadas
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-[#111111]">
            <MessageSquare size={18} className="text-[#012D61]" />
            Negociaciones integradas
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}

