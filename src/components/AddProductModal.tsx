import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/20 backdrop-blur-md z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-[5%] left-1/2 -translate-x-1/2 w-[90%] max-w-3xl bg-white  rounded-2xl shadow-[0_30px_80px_rgba(1,45,97,0.12)] z-[101] overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100  shrink-0">
              <h2 className="text-xl font-bold text-dark-contrast dark:text-white">Agregar Producto</h2>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-dark-contrast dark:hover:text-white transition-colors duration-300 ease-in-out rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Image Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-dark-contrast dark:text-white">Imágenes del Producto</label>
                <div className="flex gap-4">
                  <button className="w-24 h-24 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors duration-300 ease-in-out bg-slate-50 dark:bg-slate-800/50">
                    <Upload size={24} className="mb-2" />
                  </button>
                </div>
              </div>

              {/* Basic Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-dark-contrast dark:text-white">Nombre del Producto *</label>
                  <input type="text" placeholder="Ej: Aceite de Motor 5W30" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Categoría</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out appearance-none">
                      <option>Seleccionar</option>
                      <option>Ferretería</option>
                      <option>Automotriz</option>
                      <option>Construcción</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Marca</label>
                    <input type="text" placeholder="Ej: Shell" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Precio Unitario ($) *</label>
                    <input type="number" placeholder="0.00" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Unidad de Medida</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out appearance-none">
                      <option>Unidad</option>
                      <option>Caja</option>
                      <option>Litro</option>
                      <option>Kilogramo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Cantidad Mínima (MOQ) *</label>
                    <input type="number" placeholder="1" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-dark-contrast dark:text-white">Disponibilidad</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out appearance-none">
                      <option>Disponible</option>
                      <option>Agotado</option>
                      <option>Bajo pedido</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-dark-contrast dark:text-white">Descripción Corta</label>
                  <input type="text" placeholder="Resumen breve del producto" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out" />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-dark-contrast dark:text-white">Descripción Completa</label>
                  <textarea 
                    placeholder="Descripción detallada del producto..." 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-dark-contrast dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 ease-in-out h-32 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3 shrink-0 bg-slate-50 dark:bg-slate-800/50">
              <button 
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-300 ease-in-out border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800"
              >
                Cancelar
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl font-bold text-dark-contrast bg-primary hover:opacity-90 transition-opacity"
              >
                Agregar Producto
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
