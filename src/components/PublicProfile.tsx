import { useState } from 'react';
import { MapPin, Star, Package, Users, FileText, CheckCircle2, MessageSquare, Globe, Instagram, Linkedin, Music2, Building2, Heart } from 'lucide-react';
import Tooltip from './Tooltip';
import ReviewsModal from './ReviewsModal';

interface PublicProfileProps {
  setActiveTab: (tab: string) => void;
}

export default function PublicProfile({ setActiveTab }: PublicProfileProps) {
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);

  const mockReviews = [
    {
      id: '1',
      author: 'Constructora Bolívar',
      date: 'Hace 2 días',
      comment: 'Excelente servicio y tiempos de entrega muy rápidos. Las válvulas llegaron en perfecto estado.',
      ratings: { entrega: 5, calidad: 5, precio: 4.5, comunicacion: 5 },
      overall: 4.8
    },
    {
      id: '2',
      author: 'Industrias Metalmecánicas',
      date: 'Hace 1 semana',
      comment: 'Muy buena atención, aunque el precio podría ser un poco más competitivo. La calidad es indiscutible.',
      ratings: { entrega: 4, calidad: 5, precio: 4, comunicacion: 4.5 },
      overall: 4.4
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header Profile */}
      <div className="bg-white  rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        <div className="h-48 relative bg-slate-100 dark:bg-[#111111]">
          <img src="https://picsum.photos/seed/industry/1200/400" alt="Banner" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-4 right-4 flex gap-2">
            <div className="px-3 py-1.5 bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-1">
              <CheckCircle2 size={14} />
              Verificado
            </div>
          </div>
        </div>
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-2xl border-4 border-white dark:border-slate-800 shadow-[0_10px_40px_rgba(1,45,97,0.06)] flex items-center justify-center overflow-hidden shrink-0 -mt-16 relative z-10">
              <img src="https://picsum.photos/seed/company/200/200" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="flex-1 flex flex-col md:flex-row md:items-start justify-between gap-4 w-full">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-dark-contrast dark:text-white">Jeanfran Valero</h1>
                  <Tooltip text="Empresa verificada por Bitobbu" icon={false}>
                    <CheckCircle2 size={20} className="text-blue-500 cursor-help" />
                  </Tooltip>
                </div>
                <p className="text-text-secondary dark:text-slate-400 mt-1">Mayorista • Ferretería</p>
                
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    Maracay, Aragua
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    En línea
                  </div>
                  <div className="flex items-center gap-1">
                    Responde en ~15 min
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <button 
                    onClick={() => setIsReviewsModalOpen(true)}
                    className="flex items-center gap-1 text-amber-500 font-bold hover:underline cursor-pointer bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-lg"
                  >
                    <Star size={16} className="fill-current" />
                    4.7 <span className="text-slate-600 dark:text-slate-300 font-medium">(178 reseñas)</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    312 transacciones
                  </div>
                  <div className="flex items-center gap-1">
                    <Package size={16} />
                    1 productos
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 shrink-0">
                <Tooltip text="Guardar en tu lista de empresas favoritas" icon={false}>
                  <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-bold text-dark-contrast dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-300 ease-in-out">
                    <Heart size={16} />
                    Añadir a favoritos
                  </button>
                </Tooltip>
                <Tooltip text="Enviar una solicitud directa de cotización" icon={false}>
                  <button className="flex items-center gap-2 px-6 py-3 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-all duration-300 ease-in-out text-sm">
                    <FileText size={16} />
                    Solicitar Cotización
                  </button>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Sobre Nosotros */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
            <h3 className="text-lg font-bold text-dark-contrast dark:text-white mb-4">Sobre Nosotros</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Distribuidores de válvulas, tuberías y equipos industriales para la industria petrolera y manufacturera venezolana. Más de 20 años en el mercado.
            </p>
          </div>

          {/* Nuestros Productos */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-dark-contrast dark:text-white">Nuestros Productos</h3>
              <span className="text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full">3 productos</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-slate-100 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-[0_10px_40px_rgba(1,45,97,0.06)] transition-shadow cursor-pointer group">
                <div className="h-48 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <img src="https://picsum.photos/seed/valve/400/300" alt="Producto" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" loading="lazy" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-dark-contrast dark:text-white mb-1">Válvula de Bola 2" Acero Inoxidable</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">Válvulas industriales de alta presión para uso en refinerías.</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-dark-contrast dark:text-white">$28.50</span>
                    <span className="text-xs text-slate-400">MOQ: 20</span>
                  </div>
                </div>
              </div>
              <div className="border border-slate-100 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-[0_10px_40px_rgba(1,45,97,0.06)] transition-shadow cursor-pointer group">
                <div className="h-48 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <img src="https://picsum.photos/seed/pipe/400/300" alt="Producto" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" loading="lazy" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-dark-contrast dark:text-white mb-1">Tubería PVC Cédula 40</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">Tubería de alta resistencia para sistemas de agua potable.</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-dark-contrast dark:text-white">$15.00</span>
                    <span className="text-xs text-slate-400">MOQ: 50</span>
                  </div>
                </div>
              </div>
              <div className="border border-slate-100 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-[0_10px_40px_rgba(1,45,97,0.06)] transition-shadow cursor-pointer group">
                <div className="h-48 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  <img src="https://picsum.photos/seed/pump/400/300" alt="Producto" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" loading="lazy" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-dark-contrast dark:text-white mb-1">Bomba Centrífuga 2HP</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">Bomba de agua para uso industrial y agrícola.</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-dark-contrast dark:text-white">$120.00</span>
                    <span className="text-xs text-slate-400">MOQ: 5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Contacto y Redes */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-6">
            <h3 className="text-lg font-bold text-dark-contrast dark:text-white">Contacto y Redes</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-dark-contrast dark:text-white">Maracay, Aragua</p>
                  <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded mt-1 inline-block">Cobertura Nacional</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 size={20} className="text-slate-400 shrink-0" />
                <p className="font-bold text-dark-contrast dark:text-white">Fundada en 2004</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
              <a href="#" className="flex items-center gap-2 p-3 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-primary transition-colors duration-300 ease-in-out text-sm font-medium text-slate-600 dark:text-slate-300">
                <Globe size={16} className="text-blue-500" /> Sitio Web
              </a>
              <a href="#" className="flex items-center gap-2 p-3 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-primary transition-colors duration-300 ease-in-out text-sm font-medium text-slate-600 dark:text-slate-300">
                <Instagram size={16} className="text-pink-500" /> Instagram
              </a>
              <a href="#" className="flex items-center gap-2 p-3 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-primary transition-colors duration-300 ease-in-out text-sm font-medium text-slate-600 dark:text-slate-300">
                <Linkedin size={16} className="text-blue-700" /> LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 p-3 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-primary transition-colors duration-300 ease-in-out text-sm font-medium text-slate-600 dark:text-slate-300">
                <Music2 size={16} className="text-black dark:text-white" /> TikTok
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={16} /> Empresa verificada
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                <CheckCircle2 size={16} /> Trabaja con crédito
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Métodos de pago:</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">Transferencia Bancaria</span>
                <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">Zelle</span>
                <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">Efectivo</span>
                <span className="text-[10px] font-bold bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ReviewsModal 
        isOpen={isReviewsModalOpen}
        onClose={() => setIsReviewsModalOpen(false)}
        providerName="Jeanfran Valero"
        reviews={mockReviews}
      />
    </div>
  );
}
