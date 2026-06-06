import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleHomeSectionClick = (sectionId: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate('/#' + sectionId);
      // Wait for navigation
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <footer className="bg-[#111111] pt-16 pb-8 border-t border-white/5 relative z-10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 lg:gap-8 mb-12">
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
              <li><button onClick={() => handleHomeSectionClick('como-funciona')} className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Cómo funciona</button></li>
              <li><button onClick={() => handleHomeSectionClick('vende')} className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Ser proveedor</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Soporte</h4>
            <ul className="space-y-3">
              <li><Link to="/faq" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Preguntas frecuentes</Link></li>
              <li><a href="#" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Centro de ayuda</a></li>
              <li><Link to="/contacto" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Aviso legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Términos y condiciones</a></li>
              <li><a href="#" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Políticas de privacidad</a></li>
              <li><a href="#" className="text-gray-400 font-sans hover:text-[#D2FC31] transition-colors duration-300 ease-in-out">Política de cookies</a></li>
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
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
