import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown,
  MapPin, 
  CreditCard,
  PackageSearch,
  EyeOff,
  Crosshair
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import Tooltip from './Tooltip';
import KPICard from './KPICard';

const COLORS = ['#111111', '#D2FC31', '#0ea5e9', '#f59e0b'];

// Mock Data Comprador
const PAYMENTS_BUYER = [
  { name: 'Crédito', value: 45 },
  { name: 'Pago Mixto', value: 30 },
  { name: 'Zelle', value: 25 },
];

const SAVINGS_DATA = [
  { name: 'Solicitud 001', promedio: 1200, mejor: 1000 },
  { name: 'Solicitud 002', promedio: 3500, mejor: 3100 },
  { name: 'Solicitud 003', promedio: 800, mejor: 750 },
  { name: 'Solicitud 004', promedio: 2100, mejor: 1800 },
];

const LOGISTICS_DATA = [
  { name: 'Ene', promesa: 5, real: 4.8 },
  { name: 'Feb', promesa: 5, real: 5.2 },
  { name: 'Mar', promesa: 4, real: 4.1 },
  { name: 'Abr', promesa: 6, real: 5.5 },
];

const STATES_SUCCESS = [
  { name: 'Carabobo', value: 85 },
  { name: 'Aragua', value: 78 },
  { name: 'Miranda', value: 65 },
  { name: 'Distrito Capital', value: 50 },
];

// Mock Data Proveedor
const DEMAND_PRODUCTS = [
  { name: 'Cabillas 1/2"', peticiones: 120 },
  { name: 'Cemento 42kg', peticiones: 98 },
  { name: 'Pintura Blanca', peticiones: 86 },
  { name: 'Tubo PVC 4"', peticiones: 65 },
  { name: 'Alambre Recocido', peticiones: 45 },
];

const MISSED_OPPORTUNITIES = [
  { id: '1', producto: 'Válvula Check 4" Bronce', solicitudes: 24, ubicacion: 'Zulia' },
  { id: '2', producto: 'Resina Epóxica Industrial', solicitudes: 18, ubicacion: 'Carabobo' },
  { id: '3', producto: 'Malla Electrosoldada', solicitudes: 15, ubicacion: 'Lara' },
];

const CONVERSION_PAYMENTS = [
  { name: 'Zelle', conversion: 92 },
  { name: 'Pago Mixto', conversion: 85 },
  { name: 'Crédito 15d', conversion: 60 },
  { name: 'BS Ref', conversion: 45 },
];

const COMPETITIVE_DATA = [
  { name: 'Sem 1', tuPrecio: 22, mercado: 21 },
  { name: 'Sem 2', tuPrecio: 22, mercado: 22 },
  { name: 'Sem 3', tuPrecio: 22, mercado: 23 },
  { name: 'Sem 4', tuPrecio: 21.5, mercado: 24 },
];

const ORIGIN_DATA = [
  { name: 'Carabobo', value: 45 },
  { name: 'Aragua', value: 30 },
  { name: 'Distrito Capital', value: 15 },
  { name: 'Zulia', value: 10 },
];

export default function Analisis() {
  const [role, setRole] = useState<'comprador' | 'proveedor'>('comprador');

  return (
    <div className="space-y-8 pb-12">
      {/* Role Toggle */}
      <div className="flex bg-slate-100  p-1 rounded-xl w-fit">
        <button
          onClick={() => setRole('comprador')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ease-in-out ${
            role === 'comprador' 
              ? 'bg-white  text-dark-contrast dark:text-white shadow-[0_10px_30px_rgba(1,45,97,0.04)]' 
              : 'text-text-secondary dark:text-slate-400 hover:text-dark-contrast dark:hover:text-slate-200'
          }`}
        >
          Vista Comprador
        </button>
        <button
          onClick={() => setRole('proveedor')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ease-in-out ${
            role === 'proveedor' 
              ? 'bg-white  text-dark-contrast dark:text-white shadow-[0_10px_30px_rgba(1,45,97,0.04)]' 
              : 'text-text-secondary dark:text-slate-400 hover:text-dark-contrast dark:hover:text-slate-200'
          }`}
        >
          Vista Proveedor
        </button>
      </div>

      <AnimatePresence mode="wait">
        {role === 'comprador' ? (
          <motion.div 
            key="comprador"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-xl font-bold text-dark-contrast dark:text-white">Optimización de Caja y Riesgo</h2>
              <p className="text-sm text-text-secondary dark:text-slate-400">Verificando calidad de compras y seriedad en los envíos</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard 
                label="Ahorro Promedio" 
                value="14.5%" 
                change="+2.1%" 
                isPositive={true} 
                tooltip="Diferencia entre el mejor precio cerrado y el promedio del mercado."
              />
              <KPICard 
                label="Cumplimiento Logístico" 
                value="92%" 
                change="+5%" 
                isPositive={true} 
                tooltip="Porcentaje de pedidos entregados a tiempo según la promesa del proveedor."
              />
              <KPICard 
                label="Riesgo de Proveedores" 
                value="Bajo" 
                tooltip="Basado en puntuación de la plataforma de los proveedores que más le compras."
              />
              <KPICard 
                label="Pago Mixto o Crédito" 
                value="75%" 
                change="+10%" 
                isPositive={true} 
                tooltip="Porcentaje de operaciones cerradas usando financiamiento o pagos flexibles."
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Savings Index */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Índice de Ahorro por Solicitud</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Mejor Precio vs Promedio del Mercado</p>
                  </div>
                  <TrendingDown className="text-green-500" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SAVINGS_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Legend />
                      <Bar dataKey="promedio" name="Promedio Cotizado ($)" fill="#111111" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="mejor" name="Mejor Precio ($)" fill="#D2FC31" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Logistics Promise */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Cumplimiento de Promesa Logística</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Días Promesa vs Días Reales</p>
                  </div>
                  <PackageSearch className="text-blue-500" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={LOGISTICS_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="promesa" name="Promesa (Días)" stroke="#111111" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="real" name="Real (Días)" stroke="#0ea5e9" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Concentración de Métodos de Pago</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Distribución de modalidades de cierre</p>
                  </div>
                  <CreditCard className="text-indigo-500" />
                </div>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PAYMENTS_BUYER}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {PAYMENTS_BUYER.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Location Success */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Filtro de Localización Exitosa</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Niveles de satisfacción logística por Estado (%)</p>
                  </div>
                  <MapPin className="text-rose-500" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={STATES_SUCCESS} layout="vertical" margin={{ left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.2} />
                      <XAxis type="number" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} stroke="#94a3b8" width={80} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="value" name="Satisfacción (%)" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="proveedor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-xl font-bold text-dark-contrast dark:text-white">Inteligencia de Ventas y Mercado</h2>
              <p className="text-sm text-text-secondary dark:text-slate-400">Descubre dónde mejorar para cerrar más ventas y optimizar inventario</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard 
                label="Oportunidades Abiertas" 
                value="42" 
                change="+12" 
                isPositive={true} 
                tooltip="Solicitudes en el mercado con 0 cotizaciones enviadas por otros."
              />
              <KPICard 
                label="Tasa de Conversión" 
                value="18.5%" 
                change="+1.2%" 
                isPositive={true} 
                tooltip="Porcentaje de cotizaciones que resultan en negociaciones cerradas."
              />
              <KPICard 
                label="Competitividad de Precio" 
                value="Alta" 
                isPositive={true}
                tooltip="Basado en la comparativa de tus ofertas vs mercado."
              />
              <KPICard 
                label="Conversión Zelle" 
                value="92%" 
                change="+4%" 
                isPositive={true} 
                tooltip="Tasa de éxito en cierres cuando se ofrece Zelle."
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Demand */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Top 5: Productos Más Buscados</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Solicitudes semanales globales</p>
                  </div>
                  <TrendingUp className="text-primary" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEMAND_PRODUCTS}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="peticiones" name="Peticiones" fill="#111111" radius={[4, 4, 0, 0]}>
                        {
                          DEMAND_PRODUCTS.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#D2FC31' : '#111111'} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Missed Opportunities List */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Oportunidades Perdidas</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Productos solicitados sin respuesta en el mercado</p>
                  </div>
                  <EyeOff className="text-rose-500" />
                </div>
                <div className="space-y-4">
                  {MISSED_OPPORTUNITIES.map((opp) => (
                    <div key={opp.id} className="flex justify-between items-center p-4 bg-slate-50  rounded-xl border border-slate-100 ">
                      <div>
                        <h4 className="font-bold text-dark-contrast dark:text-white text-sm">{opp.producto}</h4>
                        <div className="flex gap-2 text-xs text-text-secondary dark:text-slate-400 mt-1">
                          <span className="flex gap-1 items-center"><MapPin size={12}/> {opp.ubicacion}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-primary">{opp.solicitudes}</span>
                        <p className="text-[10px] text-text-secondary dark:text-slate-400">Peticiones activas</p>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-center py-2 text-sm font-bold text-primary hover:underline">
                    Ver todas las oportunidades
                  </button>
                </div>
              </div>

              {/* Competitive Analysis */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Análisis de Competitividad (Cabillas 1/2")</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Tendencia de precio de cierre mensual</p>
                  </div>
                  <Crosshair className="text-indigo-500" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={COMPETITIVE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis tick={{ fontSize: 12 }} domain={['dataMin - 1', 'dataMax + 1']} stroke="#94a3b8" />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="tuPrecio" name="Tu Precio Cotizado ($)" stroke="#D2FC31" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="mercado" name="Mercado (Cierre Promedio $)" stroke="#111111" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Conversion by Payment Method */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Conversión por Método de Pago</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Tasa de éxito al ofrecer en tu cotización (%)</p>
                  </div>
                  <CreditCard className="text-amber-500" />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CONVERSION_PAYMENTS} layout="vertical" margin={{ left: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.2} />
                      <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} stroke="#94a3b8" />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} stroke="#94a3b8" width={80} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="conversion" name="Conversión (%)" fill="#111111" radius={[0, 4, 4, 0]} barSize={24}>
                        {
                          CONVERSION_PAYMENTS.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.conversion > 80 ? '#D2FC31' : '#111111'} />
                          ))
                        }
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Origin of Requests */}
              <div className="bg-white  p-6 rounded-[32px] border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-dark-contrast dark:text-white">Origen de Solicitudes</h3>
                    <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">Zonas desde las cuales te llegan pedidos</p>
                  </div>
                  <MapPin className="text-emerald-500" />
                </div>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={ORIGIN_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {ORIGIN_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#111111', borderColor: '#1c1c1c', borderRadius: '8px', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
