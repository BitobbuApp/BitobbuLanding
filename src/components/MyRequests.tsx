import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  Pause, 
  Star, 
  MessageSquare, 
  Check,
  Zap,
  DollarSign,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RequestItem, DetailedOffer } from '../types';
import NewRequestModal from './NewRequestModal';

const MOCK_REQUESTS: RequestItem[] = [
  {
    id: '1',
    product: 'Cabillas',
    category: 'Ferretería',
    quantity: '500 Unidades',
    status: 'Activo',
    expiration: '23 abr 2026',
    offersCount: 4,
    bestPrice: '$18.50',
    offers: [
      {
        id: 'o1-1',
        provider: 'Hierros Vzla',
        providerInitials: 'HV',
        rating: 4.5,
        pricePerUnit: 20,
        totalPrice: 10000,
        deliveryTime: '5 días hábiles',
        paymentTerms: 'Contado',
        warranty: 'Con Garantía',
        notes: 'Entrega inmediata en Caracas y alrededores.',
        isFastestDelivery: true
      },
      {
        id: 'o1-2',
        provider: 'Suministros Industriales C.A',
        providerInitials: 'SI',
        rating: 4.8,
        pricePerUnit: 18.50,
        totalPrice: 9250,
        deliveryTime: '7 días hábiles',
        paymentTerms: '30 días',
        warranty: 'Sin Garantía',
        notes: 'Material importado de alta resistencia. Incluye flete.',
        isBestPrice: true
      },
      {
        id: 'o1-3',
        provider: 'ConstruTodo',
        providerInitials: 'CT',
        rating: 3.9,
        pricePerUnit: 19.80,
        totalPrice: 9900,
        deliveryTime: '10 días hábiles',
        paymentTerms: '50% Anticipo',
        warranty: 'Con Garantía',
        notes: 'Descuento adicional por volumen en próximas compras.'
      },
      {
        id: 'o1-4',
        provider: 'Acero Global',
        providerInitials: 'AG',
        rating: 4.2,
        pricePerUnit: 21.00,
        totalPrice: 10500,
        deliveryTime: '3 días hábiles',
        paymentTerms: 'Contado',
        warranty: 'Sin Garantía',
        notes: 'Stock disponible para despacho inmediato.',
        isFastestDelivery: true
      }
    ]
  },
  {
    id: '2',
    product: 'Hola Jeanfran',
    category: 'Ferretería',
    quantity: '500 Unidades',
    status: 'Concretada',
    expiration: '23 abr 2026',
    offersCount: 1,
    bestPrice: '$20',
    offers: []
  },
  {
    id: '3',
    product: 'Hola',
    category: 'Ferretería',
    quantity: '1 Unidades',
    status: 'Activo',
    expiration: '24 abr 2026',
    offersCount: 0,
    bestPrice: '—',
    offers: []
  },
  {
    id: '4',
    product: 'Aceite Vegetal Refinado - 5L',
    category: 'Alimentos',
    quantity: '200 Cajas',
    status: 'Concretada',
    expiration: '—',
    offersCount: 1,
    bestPrice: '$45',
    offers: []
  },
  {
    id: '5',
    product: 'Harina de Trigo 45kg',
    category: 'Alimentos',
    quantity: '100 Unidades',
    status: 'Activo',
    expiration: '—',
    offersCount: 6,
    bestPrice: '$39.5',
    offers: []
  },
  {
    id: '6',
    product: 'Laptops Corporativas Core i7',
    category: 'IT',
    quantity: '25 Unidades',
    status: 'Concretada',
    expiration: '—',
    offersCount: 7,
    bestPrice: '$795',
    offers: [
      {
        id: 'o6-1',
        provider: 'Computadoras y Más CA',
        providerInitials: 'CM',
        rating: 4.3,
        pricePerUnit: 795,
        totalPrice: 19875,
        deliveryTime: '7 días hábiles',
        paymentTerms: 'Contado',
        notes: 'Equipos nuevos con garantía de 1 año.',
        isBestPrice: true
      },
      {
        id: 'o6-2',
        provider: 'TechVenezuela Solutions',
        providerInitials: 'TS',
        rating: 4.9,
        pricePerUnit: 820,
        totalPrice: 20500,
        deliveryTime: '5 días hábiles',
        paymentTerms: '50% Anticipo',
        notes: 'Incluye configuración inicial y soporte remoto.',
        isFastestDelivery: true
      },
      {
        id: 'o6-3',
        provider: 'InnovaTech',
        providerInitials: 'IT',
        rating: 4.6,
        pricePerUnit: 805,
        totalPrice: 20125,
        deliveryTime: '10 días hábiles',
        paymentTerms: 'Crédito 15 días',
        notes: 'Licencias de Windows 11 Pro incluidas.'
      },
      {
        id: 'o6-4',
        provider: 'Sistemas Globales',
        providerInitials: 'SG',
        rating: 4.1,
        pricePerUnit: 850,
        totalPrice: 21250,
        deliveryTime: '3 días hábiles',
        paymentTerms: 'Contado',
        notes: 'Entrega express. Equipos en stock local.',
        isFastestDelivery: true
      }
    ]
  }
];

interface MyRequestsProps {
  onViewRequest: (request: RequestItem) => void;
  onNegotiate: (request: RequestItem, offer: DetailedOffer) => void;
  onRequestQuote: () => void;
}

type SortOption = 'recency' | 'price_asc' | 'price_desc' | 'offers_desc' | 'quantity_desc';
type OfferVolumeFilter = 'all' | '0' | '1+' | '5+';

export default function MyRequests({ onViewRequest, onNegotiate, onRequestQuote }: MyRequestsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [offerVolumeFilter, setOfferVolumeFilter] = useState<OfferVolumeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recency');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleNewRequest = (data: any) => {
    console.log('Nueva solicitud:', data);
    // Here we would normally update the state or call an API
  };

  const filteredAndSortedRequests = useMemo(() => {
    let result = MOCK_REQUESTS.filter(request => {
      const matchesSearch = request.product.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           request.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'Todos' || request.status === statusFilter;
      
      let matchesVolume = true;
      if (offerVolumeFilter === '0') matchesVolume = request.offersCount === 0;
      else if (offerVolumeFilter === '1+') matchesVolume = request.offersCount >= 1;
      else if (offerVolumeFilter === '5+') matchesVolume = request.offersCount >= 5;

      return matchesSearch && matchesStatus && matchesVolume;
    });

    result.sort((a, b) => {
      const getPrice = (priceStr: string) => {
        if (priceStr === '—') return Infinity;
        return parseFloat(priceStr.replace(/[^0-9.-]+/g,""));
      };

      const getQuantity = (qtyStr: string) => {
        return parseInt(qtyStr.split(' ')[0]) || 0;
      };

      switch (sortBy) {
        case 'price_asc':
          return getPrice(a.bestPrice) - getPrice(b.bestPrice);
        case 'price_desc':
          return getPrice(b.bestPrice) - getPrice(a.bestPrice);
        case 'offers_desc':
          return b.offersCount - a.offersCount;
        case 'quantity_desc':
          return getQuantity(b.quantity) - getQuantity(a.quantity);
        case 'recency':
        default:
          return parseInt(b.id) - parseInt(a.id); // Mock recency by ID
      }
    });

    return result;
  }, [searchTerm, statusFilter, offerVolumeFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div className="hidden md:flex justify-end mb-6">
        <button 
          onClick={onRequestQuote}
          className="w-full md:w-auto bg-primary hover:opacity-90 text-dark-contrast font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
        >
          <Plus size={20} />
          <span>Nueva Solicitud</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por producto o categoría..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap gap-4">
          <div className="relative flex-1 md:flex-none min-w-[140px]">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out pr-10 focus:outline-none"
            >
              <option value="Todos">Estado: Todos</option>
              <option value="Activo">Activo</option>
              <option value="Pausada">Pausada</option>
              <option value="Concretada">Concretada</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-contrast pointer-events-none" size={16} />
          </div>

          <div className="relative flex-1 md:flex-none min-w-[140px]">
            <select 
              value={offerVolumeFilter}
              onChange={(e) => setOfferVolumeFilter(e.target.value as OfferVolumeFilter)}
              className="w-full appearance-none flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out pr-10 focus:outline-none"
            >
              <option value="all">Ofertas: Todas</option>
              <option value="0">Sin ofertas</option>
              <option value="1+">1 o más ofertas</option>
              <option value="5+">5 o más ofertas</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-contrast pointer-events-none" size={16} />
          </div>

          <div className="relative flex-1 md:flex-none min-w-[160px]">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full appearance-none flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out pr-10 focus:outline-none"
            >
              <option value="recency">Más recientes</option>
              <option value="price_asc">Precio: Menor a Mayor</option>
              <option value="price_desc">Precio: Mayor a Menor</option>
              <option value="offers_desc">Mayor cantidad de ofertas</option>
              <option value="quantity_desc">Mayor volumen (Cantidad)</option>
            </select>
            <ArrowUpDown className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-contrast pointer-events-none" size={16} />
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-50">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider w-1/4">Producto</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Cantidad</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Estado</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Vencimiento</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Ofertas</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Mejor Precio</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedRequests.map((request) => (
              <React.Fragment key={request.id}>
                <tr 
                  className={`group hover:bg-slate-50/50 transition-colors duration-300 ease-in-out cursor-pointer ${expandedId === request.id ? 'bg-slate-50/50' : ''}`}
                  onClick={() => toggleExpand(request.id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="text-text-secondary">
                        {expandedId === request.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-dark-contrast">{request.product}</p>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-text-secondary rounded-full mt-1 inline-block">
                          {request.category}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-text-primary">{request.quantity}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      request.status === 'Activo' 
                        ? 'bg-green-100 text-green-700' 
                        : request.status === 'Pausada'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-text-primary">{request.expiration}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                      request.offersCount > 0 ? 'bg-primary/20 text-dark-contrast' : 'bg-slate-100 text-text-secondary'
                    }`}>
                      {request.offersCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-dark-contrast">{request.bestPrice}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 text-slate-300">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onViewRequest(request); }}
                        className="hover:text-dark-contrast transition-colors duration-300 ease-in-out p-1"
                      >
                        <Eye size={18} />
                      </button>
                      <button className="hover:text-dark-contrast transition-colors duration-300 ease-in-out p-1"><Pause size={18} /></button>
                    </div>
                  </td>
                </tr>
                
                {/* Expanded Section */}
                <AnimatePresence>
                  {expandedId === request.id && request.offers.length > 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 bg-slate-50/30">
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-6"
                        >
                          <h4 className="text-sm font-bold text-text-secondary">Mejores Ofertas <span className="font-medium">({request.offersCount} recibidas)</span></h4>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {(() => {
                              if (!request.offers || request.offers.length === 0) return null;
                              
                              // Find best price offer
                              const bestPriceOffer = [...request.offers].sort((a, b) => a.totalPrice - b.totalPrice)[0];
                              
                              // Find fastest delivery offer
                              const parseDays = (timeStr: string) => parseInt(timeStr.replace(/[^0-9]/g, '')) || Infinity;
                              const fastestDeliveryOffer = [...request.offers].sort((a, b) => parseDays(a.deliveryTime) - parseDays(b.deliveryTime))[0];
                              
                              let offersToShow = [];
                              if (bestPriceOffer.id === fastestDeliveryOffer.id) {
                                offersToShow = [bestPriceOffer];
                                if (request.offers.length > 1) {
                                  const secondBestPrice = [...request.offers].sort((a, b) => a.totalPrice - b.totalPrice)[1];
                                  offersToShow.push(secondBestPrice);
                                }
                              } else {
                                offersToShow = [bestPriceOffer, fastestDeliveryOffer];
                              }

                              return offersToShow.slice(0, 2).map((offer) => {
                                const isBestPrice = offer.id === bestPriceOffer.id;
                                const isFastest = offer.id === fastestDeliveryOffer.id && !isBestPrice;

                                return (
                                  <div 
                                    key={offer.id} 
                                    className={`bg-white p-6 rounded-2xl border-2 transition-all duration-300 ease-in-out ${
                                      isBestPrice ? 'border-primary' : 'border-blue-400'
                                    } shadow-[0_10px_30px_rgba(1,45,97,0.04)] relative overflow-hidden`}
                                  >
                                    {/* Badge */}
                                    <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                      isBestPrice ? 'bg-primary text-dark-contrast' : 'bg-blue-500 text-white'
                                    }`}>
                                      {isBestPrice ? <DollarSign size={12} /> : <Zap size={12} />}
                                      {isBestPrice ? 'Mejor Precio' : 'Entrega más Rápida'}
                                    </div>

                                    <div className="mt-8 flex items-start gap-4">
                                      <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-dark-contrast text-lg">
                                        {offer.providerInitials}
                                      </div>
                                      <div className="flex-1">
                                        <h5 className="font-bold text-dark-contrast">{offer.provider}</h5>
                                        <div className="flex items-center gap-0.5 mt-1">
                                          {[...Array(5)].map((_, i) => (
                                            <Star 
                                              key={i} 
                                              size={12} 
                                              className={i < Math.floor(offer.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} 
                                            />
                                          ))}
                                          <span className="text-[10px] font-bold text-text-secondary ml-1">{offer.rating}</span>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="mt-6 grid grid-cols-2 gap-4">
                                      <div>
                                        <p className="text-2xl font-bold text-dark-contrast">${offer.pricePerUnit}<span className="text-sm font-medium text-text-secondary">/unidad</span></p>
                                        <p className="text-[10px] font-bold text-text-secondary mt-1 uppercase">Total: ${offer.totalPrice.toLocaleString()}</p>
                                      </div>
                                      <div className="text-right space-y-1">
                                        <p className={`text-[10px] font-bold flex items-center justify-end gap-1 ${isFastest ? 'text-blue-600' : 'text-text-secondary'}`}>
                                          {isFastest ? <Zap size={10} /> : <span className="w-2.5 h-2.5" />}
                                          {offer.deliveryTime} • {offer.paymentTerms}
                                        </p>
                                      </div>
                                    </div>

                                    <div className="mt-6 grid grid-cols-2 gap-3">
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onNegotiate(request, offer);
                                        }}
                                        className="flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 text-dark-contrast text-xs font-bold rounded-xl transition-colors duration-300 ease-in-out"
                                      >
                                        <MessageSquare size={16} />
                                        <span>Negociar</span>
                                      </button>
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onViewRequest(request);
                                        }}
                                        className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-dark-contrast text-xs font-bold rounded-xl transition-colors duration-300 ease-in-out"
                                      >
                                        <Eye size={16} />
                                        <span>Ver detalles</span>
                                      </button>
                                    </div>
                                  </div>
                                );
                              });
                            })()}
                          </div>

                          <div className="flex justify-center pt-4">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                onViewRequest(request);
                              }}
                              className="flex items-center gap-2 px-6 py-3 bg-primary rounded-xl text-xs font-bold text-dark-contrast hover:opacity-90 transition-colors duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
                            >
                              <Eye size={16} />
                              <span>Ver resumen completo ({request.offersCount} ofertas)</span>
                            </button>
                          </div>
                        </motion.div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredAndSortedRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
            <div 
              className="p-4 cursor-pointer"
              onClick={() => toggleExpand(request.id)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-dark-contrast">{request.product}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-text-secondary rounded-full mt-1 inline-block">
                    {request.category}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                  request.status === 'Activo' 
                    ? 'bg-green-100 text-green-700' 
                    : request.status === 'Pausada'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {request.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Cantidad</p>
                  <p className="font-medium text-dark-contrast">{request.quantity}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Vencimiento</p>
                  <p className="font-medium text-dark-contrast">{request.expiration}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Ofertas</p>
                  <p className="font-bold text-dark-contrast">{request.offersCount}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Mejor Precio</p>
                  <p className="font-bold text-dark-contrast">{request.bestPrice}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onViewRequest(request); }}
                    className="p-2 bg-slate-50 rounded-lg text-text-secondary hover:text-dark-contrast"
                  >
                    <Eye size={16} />
                  </button>
                  <button className="p-2 bg-slate-50 rounded-lg text-text-secondary hover:text-dark-contrast">
                    <Pause size={16} />
                  </button>
                </div>
                <div className="text-text-secondary">
                  {expandedId === request.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {expandedId === request.id && request.offers.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-slate-50/50 p-4 border-t border-slate-100"
                >
                  <h4 className="text-xs font-bold text-text-secondary mb-4">Mejores Ofertas</h4>
                  <div className="space-y-4">
                    {request.offers.filter(o => o.isBestPrice || o.isFastestDelivery).map((offer) => (
                      <div key={offer.id} className={`bg-white p-4 rounded-xl border-2 ${offer.isBestPrice ? 'border-primary' : 'border-blue-400'}`}>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider mb-3 ${
                          offer.isBestPrice ? 'bg-primary text-dark-contrast' : 'bg-blue-500 text-white'
                        }`}>
                          {offer.isBestPrice ? <DollarSign size={10} /> : <Zap size={10} />}
                          {offer.isBestPrice ? 'Mejor Precio' : 'Entrega más Rápida'}
                        </div>
                        
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-dark-contrast">
                            {offer.providerInitials}
                          </div>
                          <div>
                            <h5 className="font-bold text-sm text-dark-contrast">{offer.provider}</h5>
                            <div className="flex items-center gap-0.5">
                              <Star size={10} className="fill-yellow-400 text-yellow-400" />
                              <span className="text-[10px] font-bold text-text-secondary">{offer.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between items-end mb-4">
                          <div>
                            <p className="text-lg font-bold text-dark-contrast">${offer.pricePerUnit}</p>
                            <p className="text-[10px] text-text-secondary">Total: ${offer.totalPrice.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-dark-contrast">{offer.deliveryTime}</p>
                            <p className="text-[10px] text-text-secondary">{offer.paymentTerms}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); onNegotiate(request, offer); }}
                            className="py-2 bg-slate-50 text-dark-contrast text-xs font-bold rounded-lg"
                          >
                            Negociar
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); onViewRequest(request); }}
                            className="py-2 bg-white border border-slate-200 text-dark-contrast text-xs font-bold rounded-lg"
                          >
                            Ver detalles
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
