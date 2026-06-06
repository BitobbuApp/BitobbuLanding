import { useState, useEffect } from 'react';
import { Star, Eye, Calendar, Package } from 'lucide-react';
import Tooltip from './Tooltip';

export default function DashboardTables() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const mockNegotiations = [
    { id: '1', provider: 'Distribuidora El Sol C.A.', product: 'Aceite Vegetal - 5L', date: '15 Abr, 2026', status: 'En Negociación', amount: '$6,250', image: 'https://picsum.photos/seed/oil/100/100' },
    { id: '2', provider: 'Ferretería Industrial', product: 'Cabillas de 1/2"', date: '10 Abr, 2026', status: 'Condiciones Acordadas', amount: '$12,400', image: 'https://picsum.photos/seed/steel/100/100' },
    { id: '3', provider: 'Suministros Tech', product: 'Válvula de Bola 2"', date: '05 Abr, 2026', status: 'Cerrado', amount: '$850', image: 'https://picsum.photos/seed/valve/100/100' },
  ];

  return (
    <div className="w-full">
      <div className="bg-white  rounded-2xl border border-slate-100  shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        <div className="p-6 border-b border-slate-50  flex justify-between items-center">
          <h3 className="font-bold text-dark-contrast dark:text-white">Historial de mis negociaciones</h3>
          <button className="text-xs font-bold text-text-secondary hover:text-dark-contrast dark:hover:text-white transition-colors duration-300 ease-in-out">Ver todas</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 dark:bg-[#0a1c3a]">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Proveedor</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Monto</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary dark:text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-xs font-bold text-text-secondary dark:text-slate-400 uppercase tracking-wider text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 ">
              {isLoading ? (
                [...Array(3)].map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-200 animate-pulse"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-slate-200 rounded animate-pulse w-32"></div>
                        <div className="h-3 bg-slate-200 rounded animate-pulse w-20"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-32"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16"></div></td>
                    <td className="px-6 py-4"><div className="h-6 bg-slate-200 rounded-full animate-pulse w-24"></div></td>
                    <td className="px-6 py-4 text-right"><div className="w-8 h-8 bg-slate-200 rounded flex ml-auto animate-pulse"></div></td>
                  </tr>
                ))
              ) : (
                mockNegotiations.map((neg) => (
                  <tr key={neg.id} className="hover:bg-slate-50/50  transition-colors duration-300 ease-in-out">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={neg.image} alt={neg.product} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                      <div>
                        <p className="text-sm font-semibold text-dark-contrast dark:text-white">{neg.product}</p>
                        <div className="flex items-center gap-1 text-[10px] text-text-secondary dark:text-slate-400 mt-1">
                          <Calendar size={10} />
                          {neg.date}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-dark-contrast dark:text-white">{neg.provider}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-dark-contrast dark:text-white">{neg.amount}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                        neg.status === 'En Negociación' 
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' 
                          : neg.status === 'Condiciones Acordadas'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'
                      }`}>
                        {neg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Tooltip text="Ver detalles de la negociación" icon={false}>
                        <button className="p-2 hover:bg-slate-100  rounded-lg transition-colors duration-300 ease-in-out text-text-secondary dark:text-slate-400">
                          <Eye size={18} />
                        </button>
                      </Tooltip>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
