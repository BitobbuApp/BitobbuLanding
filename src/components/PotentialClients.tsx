import React, { useState, useEffect } from 'react';
import { Eye, Send, X, UploadCloud, CheckCircle2, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';

// Mock data for potential clients (RFQs)
const MOCK_OPPORTUNITIES = [
  {
    id: 'REQ-001',
    product: 'Laptops Dell Latitude 5420',
    category: 'Tecnología',
    quantity: 15,
    unit: 'unidades',
    location: 'Caracas, Distrito Capital',
    deadline: '15 Oct 2023',
    status: 'Abierta',
    buyer: 'Empresa XYZ C.A.'
  },
  {
    id: 'REQ-002',
    product: 'Sillas de Oficina Ergonómicas',
    category: 'Mobiliario',
    quantity: 50,
    unit: 'unidades',
    location: 'Valencia, Carabobo',
    deadline: '20 Oct 2023',
    status: 'Abierta',
    buyer: 'Corporación ABC'
  },
  {
    id: 'REQ-003',
    product: 'Mantenimiento de Servidores',
    category: 'Servicios IT',
    quantity: 1,
    unit: 'servicio',
    location: 'Maracay, Aragua',
    deadline: '18 Oct 2023',
    status: 'Urgente',
    buyer: 'Tech Solutions C.A.'
  }
];

export default function PotentialClients() {
  const [isLoading, setIsLoading] = useState(true);
  const [isQuotePanelOpen, setIsQuotePanelOpen] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  const categories = ['Todos', 'Tecnología', 'Mobiliario', 'Servicios IT', 'Construcción', 'Alimentos'];

  const [formData, setFormData] = useState({
    unitPrice: '',
    quantity: '',
    deliveryTime: '',
    paymentTerms: '',
    shippingLogistics: '',
    hasWarranty: '',
    notes: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenQuotePanel = (opp: any) => {
    setSelectedOpportunity(opp);
    setFormData(prev => ({ ...prev, quantity: opp.quantity.toString() }));
    setIsQuotePanelOpen(true);
  };

  const handleCloseQuotePanel = () => {
    setIsQuotePanelOpen(false);
    setSelectedOpportunity(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Cotización enviada:', formData);
    toast.success('Cotización enviada correctamente');
    handleCloseQuotePanel();
  };

  return (
    <div className="space-y-6">
      {/* Filters & View Toggle */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Chips Carousel */}
        <div className="flex overflow-x-auto scrollbar-hide gap-2 pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ease-in-out border ${
                selectedCategory === cat
                  ? 'bg-primary border-primary text-dark-contrast'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Toggle - Hidden on Mobile */}
        <div className="hidden lg:flex bg-white border border-slate-200 rounded-lg p-1 gap-1 self-end">
          <button 
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-md transition-colors duration-300 ease-in-out ${viewMode === 'table' ? 'bg-slate-100 text-dark-contrast' : 'text-slate-400 hover:text-dark-contrast'}`}
            title="Vista de Tabla"
          >
            <List size={18} />
          </button>
          <button 
            onClick={() => setViewMode('cards')}
            className={`p-2 rounded-md transition-colors duration-300 ease-in-out ${viewMode === 'cards' ? 'bg-slate-100 text-dark-contrast' : 'text-slate-400 hover:text-dark-contrast'}`}
            title="Vista de Tarjetas"
          >
            <LayoutGrid size={18} />
          </button>
        </div>
      </div>

      {/* Mobile View: Stacked Cards (Forced for < 1024px) */}
      <div className="lg:hidden space-y-4">
        {MOCK_OPPORTUNITIES.map((opp) => (
          <div key={opp.id} className="bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col w-full overflow-hidden">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-dark-contrast text-base leading-tight">{opp.product}</h4>
                  <p className="text-xs text-text-secondary mt-0.5">{opp.id} • {opp.category}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">
                    {opp.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Vence: {opp.deadline}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-4 mb-4">
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Comprador</p>
                  <p className="text-xs font-bold text-dark-contrast truncate">{opp.buyer}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Cantidad</p>
                  <p className="text-xs font-bold text-dark-contrast">{opp.quantity} {opp.unit}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Ubicación</p>
                  <p className="text-xs font-bold text-dark-contrast truncate">{opp.location}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Estado</p>
                  <p className="text-xs font-bold text-green-600 flex items-center gap-1">
                    <CheckCircle2 size={12} /> {opp.status}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 p-4 border-t border-slate-100 bg-slate-50/50">
              <button 
                className="py-3 bg-white hover:bg-slate-50 text-dark-contrast font-bold text-xs rounded-xl border border-slate-200 transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
              >
                Ver Detalles
                <Eye size={14} />
              </button>
              <button 
                onClick={() => handleOpenQuotePanel(opp)}
                className="py-3 bg-primary hover:opacity-90 text-dark-contrast font-bold text-xs rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
              >
                Cotizar
                <Send size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View: Table or Grid */}
      <div className="hidden lg:block bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        {viewMode === 'table' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">ID / Producto</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Comprador</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Cantidad</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Ubicación</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Vence</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  [...Array(4)].map((_, i) => (
                    <tr key={i}>
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4"></div>
                          <div className="h-3 bg-slate-200 rounded animate-pulse w-1/2"></div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-full"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-20"></div></td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <div className="w-10 h-10 bg-slate-200 rounded-lg animate-pulse"></div>
                          <div className="w-10 h-10 bg-slate-200 rounded-lg animate-pulse"></div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  MOCK_OPPORTUNITIES.map((opp) => (
                    <tr key={opp.id} className="hover:bg-slate-50/50 transition-colors duration-300 ease-in-out">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-bold text-dark-contrast">{opp.product}</p>
                          <p className="text-xs text-text-secondary mt-0.5">{opp.id} • {opp.category}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-primary">{opp.buyer}</td>
                      <td className="px-6 py-4 text-sm font-medium text-text-primary">{opp.quantity} {opp.unit}</td>
                      <td className="px-6 py-4 text-sm text-text-primary">{opp.location}</td>
                      <td className="px-6 py-4 text-sm font-medium text-text-primary">{opp.deadline}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            className="p-2 text-slate-400 hover:text-dark-contrast transition-colors duration-300 ease-in-out rounded-lg border border-slate-200 hover:border-slate-300"
                            title="Ver detalles"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => handleOpenQuotePanel(opp)}
                            className="p-2 bg-primary text-dark-contrast hover:opacity-90 transition-colors duration-300 ease-in-out rounded-lg shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
                            title="Enviar Cotización"
                          >
                            <Send size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6 bg-slate-50">
            {isLoading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col h-[260px]">
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="h-5 bg-slate-200 rounded animate-pulse w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded-md animate-pulse w-12"></div>
                    </div>
                    <div className="h-3 bg-slate-200 rounded animate-pulse w-1/4"></div>
                  </div>
                  <div className="space-y-3 flex-1">
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-full"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-5/6"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-4/6"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-1/2"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-100">
                    <div className="h-10 bg-slate-200 rounded-xl animate-pulse"></div>
                    <div className="h-10 bg-slate-200 rounded-xl animate-pulse"></div>
                  </div>
                </div>
              ))
            ) : (
              MOCK_OPPORTUNITIES.map((opp) => (
                <div key={opp.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] hover:border-primary/50 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(1,45,97,0.1)] hover:shadow-[#111111]/5">
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-bold text-dark-contrast">{opp.product}</p>
                    <span className="text-[10px] font-bold bg-slate-100 text-text-secondary px-2 py-1 rounded-md">{opp.id}</span>
                  </div>
                  <p className="text-xs text-text-secondary">{opp.category}</p>
                </div>
                
                <div className="space-y-3 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Comprador:</span>
                    <span className="font-medium text-dark-contrast">{opp.buyer}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Cantidad:</span>
                    <span className="font-medium text-dark-contrast">{opp.quantity} {opp.unit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Ubicación:</span>
                    <span className="font-medium text-dark-contrast">{opp.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Vence:</span>
                    <span className="font-medium text-dark-contrast">{opp.deadline}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-100">
                  <button 
                    className="py-2.5 text-dark-contrast text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
                  >
                    <Eye size={16} /> Detalles
                  </button>
                  <button 
                    onClick={() => handleOpenQuotePanel(opp)}
                    className="py-2.5 bg-primary text-dark-contrast text-xs font-bold rounded-xl hover:opacity-90 transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
                  >
                    <Send size={16} /> Cotizar
                  </button>
                </div>
              </div>
            ))
          )}
          </div>
        )}
      </div>

      {/* Right Sidebar Panel for Quoting */}
      <AnimatePresence>
        {isQuotePanelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseQuotePanel}
              className="fixed inset-0 bg-[#111111]/20 backdrop-blur-md z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-[0_30px_80px_rgba(1,45,97,0.12)] z-50 flex flex-col border-l border-slate-100"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h2 className="text-xl font-black text-dark-contrast">Enviar Cotización</h2>
                  <p className="text-sm text-text-secondary mt-1">Para: {selectedOpportunity?.product}</p>
                </div>
                <button 
                  onClick={handleCloseQuotePanel}
                  className="p-2 text-slate-400 hover:text-dark-contrast hover:bg-slate-100 rounded-full transition-colors duration-300 ease-in-out"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="quote-form" onSubmit={handleSubmitQuote} className="space-y-6">
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark-contrast">
                        Precio Unitario ($) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                        <input
                          type="number"
                          name="unitPrice"
                          required
                          min="0"
                          step="0.01"
                          value={formData.unitPrice}
                          onChange={handleInputChange}
                          className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                          placeholder="0.00"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-dark-contrast">
                        Cantidad <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        required
                        min="1"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Tiempo de Entrega
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="deliveryTime"
                        min="1"
                        value={formData.deliveryTime}
                        onChange={handleInputChange}
                        className="w-full pr-16 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                        placeholder="Ej. 5"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">días</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Condiciones de Pago <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="paymentTerms"
                      required
                      value={formData.paymentTerms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Contado">Contado</option>
                      <option value="Crédito 7 días">Crédito 7 días</option>
                      <option value="Crédito 15 días">Crédito 15 días</option>
                      <option value="Crédito 30 días">Crédito 30 días</option>
                      <option value="Crédito 60 días">Crédito 60 días</option>
                      <option value="Anticipado">Anticipado</option>
                      <option value="Pago Mixto (Divisas/Bs)">Pago Mixto (Divisas/Bs)</option>
                      <option value="Negociable">Negociable</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Logística de Envío <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="shippingLogistics"
                      required
                      value={formData.shippingLogistics}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Envío Gratis por agencia">Envío Gratis por agencia</option>
                      <option value="Negociable">Negociable</option>
                      <option value="Pick Up">Pick Up</option>
                      <option value="Envíos gratis a domicilio">Envíos gratis a domicilio</option>
                      <option value="Cobro al destino de agencia">Cobro al destino de agencia</option>
                      <option value="Costo del envío">Costo del envío</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      ¿El producto tiene garantía? <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="hasWarranty"
                      required
                      value={formData.hasWarranty}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Sí">Sí</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Descripción / Notas
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Detalles adicionales de tu oferta..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out h-24 resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">Archivos Adjuntos</label>
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-primary hover:bg-primary/5 transition-colors duration-300 ease-in-out cursor-pointer">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-3">
                        <UploadCloud size={20} />
                      </div>
                      <p className="text-xs font-bold text-dark-contrast mb-1">Haz clic o arrastra tus archivos aquí</p>
                      <p className="text-[10px] text-text-secondary">Imágenes, Fichas Técnicas o PDF (Máx. 5MB)</p>
                    </div>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-slate-100 bg-white flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseQuotePanel}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-dark-contrast border border-slate-200 hover:bg-slate-50 transition-colors duration-300 ease-in-out text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  form="quote-form"
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-dark-contrast bg-primary hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm"
                >
                  <CheckCircle2 size={18} />
                  Enviar Cotización
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
