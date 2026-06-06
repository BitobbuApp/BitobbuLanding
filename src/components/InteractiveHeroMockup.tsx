import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Factory, Package, Store, MapPin } from 'lucide-react';

export default function InteractiveHeroMockup() {
  const [activeTab, setActiveTab] = useState('solicitar');

  const tabs = [
    { id: 'solicitar', label: 'Solicitar' },
    { id: 'cotizaciones', label: 'Cotizaciones' },
    { id: 'proveedores', label: 'Proveedores' },
    { id: 'negociaciones', label: 'Negociaciones' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.7 }}
      className="mt-12 sm:mt-16 md:mt-20 w-full max-w-5xl mx-auto flex flex-col items-center group relative px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Tabs Container */}
        <div className="w-full max-w-2xl mb-10 flex overflow-x-auto whitespace-nowrap scrollbar-hide snap-x px-4 sm:px-0">
          <div className="flex mx-auto gap-2 bg-[#1a1a1a] p-1.5 rounded-full border border-white/5 w-max shadow-[0_25px_60px_rgba(1,45,97,0.1)]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-full text-sm font-sans font-bold transition-all duration-300 snap-center outline-none ${
                  activeTab === tab.id
                    ? 'text-[#111111]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#D2FC31] rounded-full"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mockup Container */}
        <div className="w-full bg-[#FFFFFF] rounded-2xl shadow-[0_30px_80px_rgba(1,45,97,0.12)] overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[#D2FC31]/10 relative">
        {/* Decorative Top Browser Bar */}
        <div className="h-4 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-1.5 w-full">
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>

        <div className="p-6 md:p-8 min-h-[350px] relative">
            <AnimatePresence mode="wait">
                {activeTab === 'solicitar' && (
                    <motion.div
                        key="solicitar"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full"
                    >
                        <div className="mb-6">
                            <h3 className="text-2xl font-extrabold font-display text-[#111111] mb-1">Nueva Solicitud</h3>
                            <p className="text-sm font-sans text-gray-500">Publica tu requerimiento y recibe ofertas B2B.</p>
                        </div>
                        <div className="space-y-4 flex-1">
                            <div className="space-y-1.5">
                                <label className="text-sm font-sans text-[#111111] font-bold">Producto requerido</label>
                                <input type="text" placeholder="Ej. Cable THW N° 12 AWG" className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#111111] text-sm text-[#111111] font-sans transition-colors duration-300 ease-in-out" readOnly />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-sans text-[#111111] font-bold">Volumen mensual de transacciones</label>
                                <div className="flex gap-2">
                                    <input type="text" placeholder="Cantidad" className="w-2/3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#111111] text-sm text-[#111111] font-sans transition-colors duration-300 ease-in-out" readOnly />
                                    <select className="w-1/3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#111111] text-sm text-[#111111] font-sans transition-colors duration-300 ease-in-out appearance-none" disabled>
                                        <option>Unidades</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <button className="w-full py-4 bg-[#D2FC31] hover:bg-[#c4eb2d] text-[#111111] font-bold font-sans rounded-xl transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(210,252,49,0.3)] hover:scale-[1.01] flex items-center justify-center gap-2">
                                <Send size={18} />
                                Emitir Solicitud
                            </button>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'cotizaciones' && (
                    <motion.div
                        key="cotizaciones"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full overflow-x-auto"
                    >
                        <div className="mb-6 min-w-[500px]">
                            <h3 className="text-2xl font-extrabold font-display text-[#111111] mb-1">Cotizaciones Recibidas</h3>
                            <p className="text-sm font-sans text-gray-500">Comparativa técnica y comercial.</p>
                        </div>
                        <div className="w-full border border-gray-100 rounded-xl overflow-hidden min-w-[500px]">
                            <table className="w-full text-left font-sans">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Proveedor</th>
                                        <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Precio Unit.</th>
                                        <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Acción</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr className="hover:bg-gray-50/50 transition-colors duration-300 ease-in-out">
                                        <td className="px-4 py-3 flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400 shrink-0"><Factory size={14} /></div>
                                            <div>
                                                <div className="text-sm font-bold text-[#111111]">Fábrica A</div>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-1.5 py-0.5 rounded border border-gray-100 flex items-center gap-1">
                                                        <CheckCircle2 size={10} className="text-[#111111]" /> Verificada
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm font-bold text-[#111111]">$12.40</td>
                                        <td className="px-4 py-3 text-right">
                                            <button className="text-xs font-bold text-[#111111] bg-blue-50 px-4 min-h-[44px] rounded-lg hover:bg-blue-100 transition-colors duration-300 ease-in-out inline-flex items-center justify-center">Evaluar</button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors duration-300 ease-in-out">
                                        <td className="px-4 py-3 flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400 shrink-0"><Package size={14} /></div>
                                            <div>
                                                <div className="text-sm font-bold text-[#111111]">Distribuidor B</div>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-1.5 py-0.5 rounded border border-gray-100 flex items-center gap-1">
                                                        <CheckCircle2 size={10} className="text-[#111111]" /> Verificada
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm font-bold text-[#111111]">$13.10</td>
                                        <td className="px-4 py-3 text-right">
                                            <button className="text-xs font-bold text-[#111111] bg-blue-50 px-4 min-h-[44px] rounded-lg hover:bg-blue-100 transition-colors duration-300 ease-in-out inline-flex items-center justify-center">Evaluar</button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-gray-50/50 transition-colors duration-300 ease-in-out">
                                        <td className="px-4 py-3 flex items-center gap-2">
                                            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400 shrink-0"><Store size={14} /></div>
                                            <div>
                                                <div className="text-sm font-bold text-[#111111]">Mayorista C</div>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-1.5 py-0.5 rounded border border-gray-100 flex items-center gap-1">
                                                        <CheckCircle2 size={10} className="text-[#111111]" /> Verificada
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm font-bold text-[#111111]">$13.80</td>
                                        <td className="px-4 py-3 text-right">
                                            <button className="text-xs font-bold text-[#111111] bg-blue-50 px-4 min-h-[44px] rounded-lg hover:bg-blue-100 transition-colors duration-300 ease-in-out inline-flex items-center justify-center">Evaluar</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'proveedores' && (
                    <motion.div
                        key="proveedores"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full"
                    >
                        <div className="mb-6">
                            <h3 className="text-2xl font-extrabold font-display text-[#111111] mb-1">Proveedores Verificados</h3>
                            <p className="text-sm font-sans text-gray-500">Con presencia y respaldo en el país.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { name: "Industrias Metalmecánicas CA", type: "Fábrica", location: "Valencia, Carabobo", icon: Factory },
                                { name: "Suministros Globales", type: "Mayorista", location: "Caracas, Distrito Capital", icon: Store }
                            ].map((prov, i) => (
                                <div key={i} className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 hover:bg-white hover:border-gray-100 transition-colors duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex items-center justify-center text-[#111111] shrink-0">
                                            <prov.icon size={20} />
                                        </div>
                                        <div className="px-2 py-1 bg-blue-50 text-[#111111] text-[10px] font-bold rounded flex items-center gap-1 border border-blue-100">
                                            <CheckCircle2 size={10} /> RIF Validado
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-sm text-[#111111] mb-1 leading-tight">{prov.name}</h4>
                                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">{prov.type}</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500 font-sans">
                                        <MapPin size={12} />
                                        <span>{prov.location}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'negociaciones' && (
                    <motion.div
                        key="negociaciones"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col h-full"
                    >
                        <div className="mb-6">
                            <h3 className="text-2xl font-extrabold font-display text-[#111111] mb-1">Estado de Negociación</h3>
                            <p className="text-sm font-sans text-gray-500">Trazabilidad desde el inicio hasta el cierre.</p>
                        </div>
                        <div className="relative pl-6 space-y-6 pt-2 font-sans">
                            {/* Vertical Line */}
                            <div className="absolute left-2.5 top-4 bottom-4 w-px bg-gray-200"></div>
                            
                            <div className="relative z-10 flex gap-4 items-start">
                                <div className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-[0_10px_30px_rgba(1,45,97,0.04)] shadow-[#111111]/20">
                                    <CheckCircle2 size={12} />
                                </div>
                                <div className="flex-1">
                                    <h5 className="text-sm font-bold text-[#111111]">Solicitud Emitida</h5>
                                    <p className="text-xs text-gray-500">Requerimiento enviado a la red de proveedores.</p>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Hace 2 d</span>
                            </div>

                            <div className="relative z-10 flex gap-4 items-start">
                                <div className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-[0_10px_30px_rgba(1,45,97,0.04)] shadow-[#111111]/20">
                                    <CheckCircle2 size={12} />
                                </div>
                                <div className="flex-1">
                                    <h5 className="text-sm font-bold text-[#111111]">Ofertas Recibidas</h5>
                                    <p className="text-xs text-gray-500">3 proveedores han cotizado tu solicitud.</p>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Ayer</span>
                            </div>

                            <div className="relative z-10 flex gap-4 items-start">
                                <div className="w-5 h-5 rounded-full bg-[#D2FC31] text-[#111111] flex items-center justify-center shrink-0 mt-0.5 border border-[#c4eb2d] shadow-[0_10px_30px_rgba(1,45,97,0.04)] shadow-[#D2FC31]/20">
                                    <div className="w-2 h-2 rounded-full bg-[#111111]"></div>
                                </div>
                                <div className="flex-1">
                                    <h5 className="text-sm font-bold text-[#111111]">Condiciones Acordadas</h5>
                                    <p className="text-xs text-[#111111] font-medium bg-blue-50 inline-block px-2 py-0.5 rounded mt-1 border border-blue-100">Esperando orden de compra</p>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Hoy</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>
      </div>
    </motion.div>
  );
}
