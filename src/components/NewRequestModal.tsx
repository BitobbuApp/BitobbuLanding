import React, { useState } from 'react';
import { X, Send, Package, Hash, Tag, FileText, Calendar, MapPin, CreditCard, Truck, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NewRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export default function NewRequestModal({ isOpen, onClose, onSubmit }: NewRequestModalProps) {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    unit: 'Unidades',
    category: 'Ferretería',
    deliveryStatus: 'Inmediata',
    municipality: '',
    paymentTerms: 'Contado',
    offerDeadline: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/20 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-[0_30px_80px_rgba(1,45,97,0.12)] overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50 shrink-0">
              <div>
                <h3 className="text-xl font-bold text-dark-contrast">Nueva Solicitud</h3>
                <p className="text-xs text-text-secondary font-medium">Completa los detalles de tu requerimiento</p>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-text-secondary transition-colors duration-300 ease-in-out"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Producto */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Package size={12} className="text-primary" />
                    Producto / Selección de Vitrina
                  </label>
                  <input
                    required
                    type="text"
                    placeholder='Ej. Cabillas de 1/2" o selecciona de la vitrina'
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                  />
                </div>

                {/* Cantidad y Unidad */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Hash size={12} className="text-primary" />
                    Cantidad
                  </label>
                  <div className="flex gap-2">
                    <input
                      required
                      type="number"
                      placeholder="0"
                      className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                    <select
                      className="w-32 px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out appearance-none font-medium"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    >
                      <option>Unidades</option>
                      <option>Kilos</option>
                      <option>Toneladas</option>
                      <option>Metros</option>
                      <option>Cajas</option>
                      <option>Servicio</option>
                    </select>
                  </div>
                </div>

                {/* Estado de Entrega */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Truck size={12} className="text-primary" />
                    Estado de Entrega
                  </label>
                  <select
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out appearance-none font-medium"
                    value={formData.deliveryStatus}
                    onChange={(e) => setFormData({ ...formData, deliveryStatus: e.target.value })}
                  >
                    <option>Inmediata</option>
                    <option>Bajo Pedido</option>
                    <option>7-15 días</option>
                    <option>Importación</option>
                  </select>
                </div>

                {/* Municipio */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <MapPin size={12} className="text-primary" />
                    Municipio de Entrega
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Ej. Chacao, Caracas"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
                    value={formData.municipality}
                    onChange={(e) => setFormData({ ...formData, municipality: e.target.value })}
                  />
                </div>

                {/* Condiciones de Pago */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <CreditCard size={12} className="text-primary" />
                    Condiciones de Pago
                  </label>
                  <select
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out appearance-none font-medium"
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                  >
                    <option>Contado</option>
                    <option>Crédito 7 días</option>
                    <option>Crédito 15 días</option>
                    <option>Crédito 30 días</option>
                    <option>Anticipo 50%</option>
                    <option>Negociable</option>
                  </select>
                </div>

                {/* Vencimiento de Oferta */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Clock size={12} className="text-primary" />
                    Vencimiento de Oferta
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
                    value={formData.offerDeadline}
                    onChange={(e) => setFormData({ ...formData, offerDeadline: e.target.value })}
                  />
                </div>

                {/* Categoría */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                    <Tag size={12} className="text-primary" />
                    Categoría
                  </label>
                  <select
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out appearance-none font-medium"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option>Ferretería</option>
                    <option>Alimentos</option>
                    <option>IT / Tecnología</option>
                    <option>Oficina</option>
                    <option>Servicios</option>
                  </select>
                </div>
              </div>

              {/* Descripción Detallada */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider flex items-center gap-2">
                  <FileText size={12} className="text-primary" />
                  Descripción Detallada
                </label>
                <textarea
                  rows={3}
                  placeholder="Especificaciones técnicas, marcas preferidas, condiciones especiales..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="pt-2 flex gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-dark-contrast font-bold rounded-2xl transition-all duration-300 ease-in-out text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3.5 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-2xl transition-all duration-300 ease-in-out shadow-[0_20px_50px_rgba(1,45,97,0.08)] shadow-primary/20 flex items-center justify-center gap-2 text-sm"
                >
                  <Send size={18} />
                  <span>Publicar Solicitud</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
