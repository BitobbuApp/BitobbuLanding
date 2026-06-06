import { useState } from 'react';
import { MapPin, Star, Package, Users, FileText, Settings, Plus, Edit2, Trash2, Eye, MessageSquare, CheckCircle2, Search, Download, Info, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import ReviewsModal from './ReviewsModal';
import AddProductModal from './AddProductModal';
import Tooltip from './Tooltip';

interface MiVitrinaProps {
  setActiveTab: (tab: string) => void;
}

export default function MiVitrina({ setActiveTab }: MiVitrinaProps) {
  const [activeTab, setLocalActiveTab] = useState('productos');
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);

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
      {/* Header Profile - Updated layout */}
      <div className="bg-[#111111] rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        <div className="h-48 relative bg-[#111111]">
          <img src="https://picsum.photos/seed/industry/1200/400" alt="Banner" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
          <div className="absolute top-4 right-4 flex gap-2">
            <div className="px-3 py-1.5 bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-1">
              <CheckCircle2 size={14} />
              Verificado
            </div>
          </div>
        </div>
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 bg-white rounded-2xl border-4 border-[#111111] shadow-[0_10px_40px_rgba(1,45,97,0.06)] flex items-center justify-center overflow-hidden shrink-0 -mt-16 relative z-10">
              <img src="https://picsum.photos/seed/company/200/200" alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="flex-1 flex flex-col md:flex-row md:items-start justify-between gap-4 w-full">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-white">Jeanfran Valero</h1>
                  <CheckCircle2 size={20} className="text-blue-400" />
                </div>
                <p className="text-slate-300 mt-1">Mayorista • Ferretería</p>
                
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    Maracay, Aragua
                  </div>
                  <button 
                    onClick={() => setIsReviewsModalOpen(true)}
                    className="flex items-center gap-1 text-amber-400 font-bold hover:underline cursor-pointer bg-white/10 px-2 py-1 rounded-lg"
                  >
                    <Star size={16} className="fill-current" />
                    4.7 <span className="text-slate-200 font-medium">(178 reseñas)</span>
                  </button>
                  <div className="flex items-center gap-1">
                    <FileText size={16} />
                    312 transacciones
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 shrink-0">
                <button 
                  onClick={() => setActiveTab('configuracion')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-sm font-bold text-white hover:bg-white/20 transition-colors duration-300 ease-in-out"
                >
                  <Settings size={16} />
                  Editar perfil
                </button>
                <button 
                  onClick={() => setActiveTab('perfil-publico')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-sm font-bold text-white hover:bg-white/20 transition-colors duration-300 ease-in-out"
                >
                  <Eye size={16} />
                  Ver como público
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white  p-6 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
            <h3 className="text-sm font-bold text-dark-contrast dark:text-white mb-4">Información de la Empresa</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Sobre Nosotros</p>
                <p className="text-sm text-dark-contrast dark:text-white">Distribuidores de válvulas, tuberías y equipos industriales para la industria petrolera y manufacturera venezolana. Más de 20 años en el mercado.</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Fundación</p>
                <p className="text-sm text-dark-contrast dark:text-white">2004</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Cobertura</p>
                <p className="text-sm text-dark-contrast dark:text-white">Nacional</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-3">
                <Package size={24} />
              </div>
              <h3 className="text-2xl font-bold text-dark-contrast dark:text-white">124</h3>
              <div className="text-xs text-text-secondary dark:text-slate-400 font-medium flex items-center justify-center">
                Productos <Tooltip text="Total de productos activos en tu vitrina." />
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-3">
                <FileText size={24} />
              </div>
              <h3 className="text-2xl font-bold text-dark-contrast dark:text-white">312</h3>
              <div className="text-xs text-text-secondary dark:text-slate-400 font-medium flex items-center justify-center">
                Transacciones <Tooltip text="Negocios cerrados exitosamente en Bitobbu." />
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-3">
                <Star size={24} />
              </div>
              <h3 className="text-2xl font-bold text-dark-contrast dark:text-white">4.7</h3>
              <div className="text-xs text-text-secondary dark:text-slate-400 font-medium flex items-center justify-center">
                Calificación <Tooltip text="Promedio de las calificaciones recibidas por tus clientes." />
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mb-3">
                <Clock size={24} />
              </div>
              <h3 className="text-2xl font-bold text-dark-contrast dark:text-white">~15m</h3>
              <div className="text-xs text-text-secondary dark:text-slate-400 font-medium flex items-center justify-center">
                Tiempo Resp. <Tooltip text="Tiempo promedio que tardas en responder a una solicitud." />
              </div>
            </div>
          </div>

          {/* Tabs & Content */}
          <div className="bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
            <div className="flex border-b border-slate-100 dark:border-slate-700">
              <button 
                onClick={() => setLocalActiveTab('productos')}
                className={`flex-1 py-4 text-sm font-bold transition-colors duration-300 ease-in-out ${activeTab === 'productos' ? 'text-dark-contrast dark:text-white border-b-2 border-primary' : 'text-slate-500 dark:text-slate-400 hover:text-dark-contrast dark:hover:text-white'}`}
              >
                Mis Productos
              </button>
              <button 
                onClick={() => setLocalActiveTab('historial')}
                className={`flex-1 py-4 text-sm font-bold transition-colors duration-300 ease-in-out ${activeTab === 'historial' ? 'text-dark-contrast dark:text-white border-b-2 border-primary' : 'text-slate-500 dark:text-slate-400 hover:text-dark-contrast dark:hover:text-white'}`}
              >
                Historial de Transacciones
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'productos' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="relative flex-1 w-full">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Buscar productos..." 
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-300 ease-in-out flex-1 sm:flex-none">
                        <Download size={16} />
                        <span className="hidden sm:inline">Importar masivamente</span>
                        <span className="sm:hidden">Importar</span>
                      </button>
                      <button 
                        onClick={() => setIsAddProductModalOpen(true)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-all duration-300 ease-in-out text-sm flex-1 sm:flex-none"
                      >
                        <Plus size={16} />
                        Agregar Producto
                      </button>
                    </div>
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-700">
                          <th className="pb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Producto</th>
                          <th className="pb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Categoría</th>
                          <th className="pb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Precio</th>
                          <th className="pb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Estado</th>
                          <th className="pb-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3].map((i) => (
                          <tr key={i} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-300 ease-in-out">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden shrink-0">
                                  <img src={`https://picsum.photos/seed/${i}/100/100`} alt="Producto" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-dark-contrast dark:text-white">Válvula de Bola 2"</p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">SKU: VAL-00{i}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 text-sm text-slate-600 dark:text-slate-300">Ferretería</td>
                            <td className="py-4 text-sm font-bold text-dark-contrast dark:text-white">$28.50</td>
                            <td className="py-4">
                              <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-md">Activo</span>
                            </td>
                            <td className="py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out rounded-lg hover:bg-blue-50 dark:hover:bg-blue-500/10">
                                  <Edit2 size={16} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-300 ease-in-out rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="md:hidden space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex gap-4">
                        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-xl overflow-hidden shrink-0">
                          <img src={`https://picsum.photos/seed/${i}/100/100`} alt="Producto" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold text-dark-contrast dark:text-white truncate">Válvula de Bola 2"</h4>
                            <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded-md shrink-0 ml-2">Activo</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Ferretería • SKU: VAL-00{i}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm font-bold text-dark-contrast dark:text-white">$28.50</span>
                            <div className="flex gap-1">
                              <button className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out rounded-lg hover:bg-blue-50 dark:hover:bg-blue-500/10">
                                <Edit2 size={14} />
                              </button>
                              <button className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-300 ease-in-out rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'historial' && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText size={24} className="text-slate-400" />
                  </div>
                  <h4 className="text-lg font-bold text-dark-contrast dark:text-white mb-2">No hay transacciones recientes</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">Tus ventas y compras completadas aparecerán aquí.</p>
                </div>
              )}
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

      <AddProductModal 
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
      />
    </div>
  );
}
