import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Lightbulb, Boxes, Truck, Factory, Globe, FileText, Users, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onLogin?: () => void;
}

const solucionesItems = [
  { name: 'Emprendedores', description: 'Encuentra proveedores para tu negocio.', icon: Lightbulb, path: '/soluciones/emprendedores' },
  { name: 'Mayoristas', description: 'Llega a más compradores B2B.', icon: Boxes, path: '/soluciones/mayoristas' },
  { name: 'Distribuidores', description: 'Conecta con comercios y empresas.', icon: Truck, path: '/soluciones/mayoristas' },
  { name: 'Fábricas', description: 'Coloca tu producción en el mercado.', icon: Factory, path: '/soluciones/fabricas' },
  { name: 'Importadores', description: 'Mueve volumen rápidamente.', icon: Globe, path: '/soluciones/importadores' }
];

const licitacionesItems = [
  { name: 'Gestión de RFQ', description: 'Crea solicitudes estructuradas para múltiples proveedores.', icon: FileText, path: '/plataforma/cotizaciones' },
  { name: 'Comparador de Precios', description: 'Analiza ofertas en una matriz limpia y rápida.', icon: ShoppingBag, path: '/plataforma/marketplace' },
  { name: 'Directorio Verificado', description: 'Proveedores con registro legal e inventario validado.', icon: Users, path: '/plataforma/proveedores' }
];

export default function Navbar({ onLogin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobilePlataformaOpen, setIsMobilePlataformaOpen] = useState(false);
  const [isMobileFuncionalidadesOpen, setIsMobileFuncionalidadesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navClasses = `fixed z-50 transition-all duration-500 ease-in-out flex items-center justify-between px-4 sm:px-6 xl:px-8 h-20 xl:h-[72px]
    ${isScrolled
      ? 'top-0 xl:top-4 w-full xl:max-w-7xl xl:left-1/2 xl:-translate-x-1/2 bg-[#012D61]/95 backdrop-blur-md border-b xl:border border-white/5 rounded-none xl:rounded-full shadow-[0_20px_50px_rgba(1,45,97,0.3)]'
      : 'top-0 w-full left-0 bg-[#012D61] border-transparent rounded-none'
    }`;

  const linkClasses = `group relative text-sm font-sans font-normal transition-all duration-300 h-[44px] px-3 flex items-center justify-center whitespace-nowrap text-white hover:text-[#D2FC31]`;

  const isActive = (path: string) => location.pathname === path;

  const handleLoginClick = () => {
    if (onLogin) {
      onLogin();
    } else {
      navigate('/'); // Default behavior if not on landing page
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={navClasses}>
        <Link to="/" className="flex items-center cursor-pointer h-[44px]">
          <img src="/assets/logo-w.svg" alt="Bitobbu" className="h-8 w-auto object-contain" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-6">
          <div className="relative group">
            <button className={`${linkClasses} cursor-pointer`}>
              Soluciones
              <span className={`absolute bottom-2 left-0 h-[2px] transition-all duration-300 rounded-full ${isActive('/') ? 'w-full bg-[#D2FC31]' : 'w-0 group-hover:w-full bg-[#D2FC31]'}`}></span>
            </button>
            <div className="absolute top-full left-0 mt-4 w-[600px] rounded-xl shadow-[0_20px_50px_rgba(1,45,97,0.1)] border border-[#E2E8F0] transition-all duration-300 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 bg-[#FFFFFF]">
              <div className="p-6 grid grid-cols-2 gap-4">
                {solucionesItems.map((item) => (
                  <Link key={item.name} to={item.path} className="p-4 rounded-xl transition-colors duration-300 ease-in-out hover:bg-[#F8FAFC] flex items-start gap-4 group/item">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover/item:bg-[#D2FC31] transition-colors border border-gray-100 group-hover/item:border-transparent">
                      <item.icon size={18} className="text-[#111111]" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-[16px] text-[#111111] mb-1">{item.name}</h4>
                      <p className="font-sans text-[14px] text-gray-500 leading-snug">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <button className={`${linkClasses} cursor-pointer`}>
              Licitaciones
              <span className={`absolute bottom-2 left-0 h-[2px] transition-all duration-300 rounded-full ${isActive('/catalogo') ? 'w-full bg-[#D2FC31]' : 'w-0 group-hover:w-full bg-[#D2FC31]'}`}></span>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[650px] rounded-xl shadow-[0_20px_50px_rgba(1,45,97,0.1)] border border-[#E2E8F0] transition-all duration-300 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 bg-[#FFFFFF]">
              <div className="p-6 grid grid-cols-2 gap-4">
                {licitacionesItems.map((item) => (
                  <Link key={item.name} to={item.path} className="p-4 rounded-xl transition-colors duration-300 ease-in-out hover:bg-[#F8FAFC] flex items-start gap-4 group/item">
                    <div className="mt-0.5 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover/item:bg-[#D2FC31] transition-colors border border-gray-100 group-hover/item:border-transparent">
                      <item.icon size={18} className="text-[#111111]" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-[16px] text-[#111111] mb-1">{item.name}</h4>
                      <p className="font-sans text-[14px] text-gray-500 leading-snug">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/como-funciona" className={linkClasses}>
            ¿Cómo funciona?
            <span className={`absolute bottom-2 left-0 h-[2px] transition-all duration-300 rounded-full ${isActive('/como-funciona') ? 'w-full bg-[#D2FC31]' : 'w-0 group-hover:w-full bg-[#D2FC31]'}`}></span>
          </Link>
          <Link to="/contacto" className={linkClasses}>
            Contacto
            <span className={`absolute bottom-2 left-0 h-[2px] transition-all duration-300 rounded-full ${isActive('/contacto') ? 'w-full bg-[#D2FC31]' : 'w-0 group-hover:w-full bg-[#D2FC31]'}`}></span>
          </Link>
        </div>

        {/* Buttons */}
        <div className="hidden xl:flex items-center gap-3">
          <button
            onClick={handleLoginClick}
            className="min-w-[120px] h-[44px] px-4 flex items-center justify-center border border-white text-white text-sm font-bold rounded-full transition-all duration-300 hover:scale-105 hover:bg-white/10"
          >
            Vender
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('/proveedores')}
            className="min-w-[150px] h-[44px] px-4 flex items-center justify-center bg-[#D2FC31] text-[#111111] text-sm font-bold rounded-full hover:bg-[#bce427] transition-all duration-300"
          >
            Comprar
          </motion.button>
        </div>

        <button
          className="xl:hidden w-[44px] h-[44px] flex items-center justify-center relative z-10 transition-colors duration-300 text-white hover:text-[#D2FC31]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="xl:hidden fixed top-[72px] left-0 w-full bg-[#012D61] border-b border-white/10 px-4 py-6 space-y-4 overflow-hidden z-40"
          >
            <div className="space-y-1">
              <button onClick={() => setIsMobilePlataformaOpen(!isMobilePlataformaOpen)} className="flex items-center justify-between w-full text-left py-3 px-4 rounded-xl text-lg font-sans font-normal transition-colors duration-300 ease-in-out text-white hover:bg-white/5">
                <span>Soluciones</span>
                <ChevronDown size={20} className={`transform transition-transform duration-300 ${isMobilePlataformaOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isMobilePlataformaOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden flex flex-col gap-1 px-4">
                    {solucionesItems.map((item) => (
                      <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className="py-2 px-4 rounded-lg text-base font-sans flex items-center gap-3 transition-colors duration-300 text-gray-300 hover:text-[#D2FC31] hover:bg-white/5">
                        <item.icon size={18} />
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1">
              <button onClick={() => setIsMobileFuncionalidadesOpen(!isMobileFuncionalidadesOpen)} className="flex items-center justify-between w-full text-left py-3 px-4 rounded-xl text-lg font-sans font-normal transition-colors duration-300 ease-in-out text-white hover:bg-white/5">
                <span>Licitaciones</span>
                <ChevronDown size={20} className={`transform transition-transform duration-300 ${isMobileFuncionalidadesOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isMobileFuncionalidadesOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden flex flex-col gap-1 px-4">
                    {licitacionesItems.map((item) => (
                      <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className="py-2 px-4 rounded-lg text-base font-sans flex items-center gap-3 transition-colors duration-300 text-gray-300 hover:text-[#D2FC31] hover:bg-white/5">
                        <item.icon size={18} />
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/como-funciona" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 rounded-xl text-lg font-sans font-normal transition-colors duration-300 ease-in-out text-white hover:bg-white/5 hover:text-[#D2FC31]">¿Cómo funciona?</Link>
            <Link to="/contacto" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left py-3 px-4 rounded-xl text-lg font-sans font-normal transition-colors duration-300 ease-in-out text-white hover:bg-white/5 hover:text-[#D2FC31]">Contacto</Link>

            <div className="pt-4 flex flex-col gap-3 border-t border-white/10">
              <button onClick={handleLoginClick} className="w-full h-[44px] px-4 flex items-center justify-center border border-white text-white text-sm font-bold rounded-full hover:bg-white/10 transition-all duration-300">
                Vender
              </button>
              <button
                onClick={() => { navigate('/proveedores'); setIsMobileMenuOpen(false); }}
                className="w-full h-[44px] px-4 flex items-center justify-center bg-[#D2FC31] text-[#111111] text-sm font-bold rounded-full hover:bg-[#bce427] transition-all duration-300 shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
              >
                Comprar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

