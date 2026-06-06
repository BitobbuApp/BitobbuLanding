import { Star, MessageSquare, Eye, TrendingDown, TrendingUp, Zap, BarChart3, ArrowLeft, Package, Calendar, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { RequestItem, DetailedOffer } from '../types';

interface RequestDetailProps {
  request: RequestItem;
  onBack: () => void;
  onViewOffer: (offer: DetailedOffer) => void;
  onNegotiate: (offer: DetailedOffer) => void;
}

export default function RequestDetail({ request, onBack, onViewOffer, onNegotiate }: RequestDetailProps) {
  // Mock calculations for KPIs
  const prices = request.offers.length > 0 ? request.offers.map(o => o.totalPrice) : [0];
  const minPrice = Math.min(...prices);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / (prices.length || 1);
  const maxPrice = Math.max(...prices);

  // Find fastest delivery
  const deliveryDays = request.offers.map(o => {
    const match = o.deliveryTime.match(/\d+/);
    return match ? parseInt(match[0]) : 999;
  });
  const fastestDelivery = request.offers.length > 0 ? Math.min(...deliveryDays) : '—';

  return (
    <div className="space-y-8 pb-20">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-text-secondary hover:text-dark-contrast transition-colors duration-300 ease-in-out font-bold text-sm"
        >
          <ArrowLeft size={18} />
          <span>Volver a Mis Solicitudes</span>
        </button>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <h2 className="text-xl font-bold text-dark-contrast">{request.product}</h2>
            <p className="text-xs font-medium text-text-secondary">{request.quantity} • {request.category}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            request.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {request.status}
          </div>
        </div>
      </div>

      {/* Resumen de tu Solicitud */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-48 h-48 bg-slate-100 rounded-2xl overflow-hidden shrink-0">
          <img src={`https://picsum.photos/seed/${request.id}/400/400`} alt={request.product} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="flex-1 space-y-4">
          <h3 className="text-sm font-bold text-dark-contrast uppercase tracking-wider">Resumen de tu Solicitud</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3">
              <Package className="text-slate-400 mt-0.5" size={18} />
              <div>
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Producto / Servicio</p>
                <p className="text-sm font-semibold text-dark-contrast mt-1">{request.product}</p>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3">
              <BarChart3 className="text-slate-400 mt-0.5" size={18} />
              <div>
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Cantidad Requerida</p>
                <p className="text-sm font-semibold text-dark-contrast mt-1">{request.quantity}</p>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3">
              <Calendar className="text-slate-400 mt-0.5" size={18} />
              <div>
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Fecha de Vencimiento</p>
                <p className="text-sm font-semibold text-dark-contrast mt-1">{request.expiration}</p>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3">
              <MapPin className="text-slate-400 mt-0.5" size={18} />
              <div>
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Categoría</p>
                <p className="text-sm font-semibold text-dark-contrast mt-1">{request.category}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-green-50 border border-green-100 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <TrendingDown size={16} />
            <span className="text-xs font-bold uppercase">Precio más bajo</span>
          </div>
          <h3 className="text-2xl font-bold text-green-700">
            {minPrice > 0 ? `$${minPrice.toLocaleString()}` : '—'}
          </h3>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <BarChart3 size={16} />
            <span className="text-xs font-bold uppercase">Precio promedio</span>
          </div>
          <h3 className="text-2xl font-bold text-blue-700">
            {avgPrice > 0 ? `$${Math.round(avgPrice).toLocaleString()}` : '—'}
          </h3>
        </div>

        <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-orange-600 mb-2">
            <TrendingUp size={16} />
            <span className="text-xs font-bold uppercase">Precio más alto</span>
          </div>
          <h3 className="text-2xl font-bold text-orange-700">
            {maxPrice > 0 ? `$${maxPrice.toLocaleString()}` : '—'}
          </h3>
        </div>

        <div className="bg-purple-50 border border-purple-100 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-purple-600 mb-2">
            <Zap size={16} />
            <span className="text-xs font-bold uppercase">Entrega más rápida</span>
          </div>
          <h3 className="text-2xl font-bold text-purple-700">
            {fastestDelivery !== '—' ? `${fastestDelivery} días hábiles` : '—'}
          </h3>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        <div className="p-8 border-b border-slate-50">
          <h3 className="text-xl font-bold text-dark-contrast">Comparativa de Ofertas</h3>
          <p className="text-sm font-medium text-text-secondary mt-1">{request.offersCount} propuestas recibidas</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
                <th className="px-8 py-4">Proveedor</th>
                <th className="px-8 py-4">Precio Total</th>
                <th className="px-8 py-4">Condiciones</th>
                <th className="px-8 py-4">Entrega</th>
                <th className="px-8 py-4">Notas</th>
                <th className="px-8 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {request.offers.map((offer) => (
                <tr key={offer.id} className="hover:bg-slate-50/50 transition-colors duration-300 ease-in-out group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-dark-contrast ${
                        offer.providerInitials === 'C' ? 'bg-primary' : 'bg-slate-100'
                      }`}>
                        {offer.providerInitials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-dark-contrast">{offer.provider}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={10} 
                              className={i < Math.floor(offer.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} 
                            />
                          ))}
                          <span className="text-[10px] font-bold text-text-secondary ml-1">{offer.rating}</span>
                        </div>
                        {offer.isBestPrice && (
                          <span className="inline-block bg-primary text-dark-contrast text-[8px] font-bold px-2 py-0.5 rounded-full mt-2 uppercase tracking-wider">
                            🏆 Mejor Oferta
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-lg font-bold text-dark-contrast">${offer.totalPrice.toLocaleString()}</p>
                    <p className="text-[10px] font-bold text-text-secondary mt-1">${offer.pricePerUnit} × {request.quantity.split(' ')[0]}</p>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-medium text-text-primary">{offer.paymentTerms}</p>
                    <p className="text-xs text-text-secondary mt-1">{offer.warranty || 'Sin Garantía'}</p>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium text-text-primary">{offer.deliveryTime}</td>
                  <td className="px-8 py-6">
                    <p className="text-xs text-text-secondary max-w-xs line-clamp-2 leading-relaxed">
                      {offer.notes}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        onClick={() => onNegotiate(offer)}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-dark-contrast text-xs font-bold rounded-xl transition-colors duration-300 ease-in-out"
                      >
                        <MessageSquare size={14} className="text-blue-500" />
                        Negociar
                      </button>
                      <button 
                        onClick={() => onViewOffer(offer)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 hover:border-dark-contrast text-dark-contrast text-xs font-bold rounded-xl transition-colors duration-300 ease-in-out"
                      >
                        <Eye size={14} />
                        Ver Detalle
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
