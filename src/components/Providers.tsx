import { useState, useMemo, useEffect } from 'react';
import { Star, Search, Filter, ShoppingBag, X, Plus, MapPin, Briefcase, Clock, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, MessageSquare, LayoutGrid, List, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';
import { Provider } from '../types';
import ReviewsModal from './ReviewsModal';
import Tooltip from './Tooltip';

// Mock Geographic Data
const VENEZUELA_STATES = {
  "Distrito Capital": ["Libertador"],
  "Miranda": ["Chacao", "Baruta", "Sucre", "El Hatillo", "Guaicaipuro"],
  "Carabobo": ["Valencia", "San Diego", "Naguanagua", "Puerto Cabello"],
  "Zulia": ["Maracaibo", "San Francisco", "Cabimas"],
  "Lara": ["Iribarren", "Palavecino"],
};

const MOCK_INVENTORY = [
  { id: '1', name: 'Producto A', price: 100 },
  { id: '2', name: 'Producto B', price: 200 },
  { id: '3', name: 'Producto C', price: 300 },
];

const COMPANY_TYPES = [
  "Fabricante",
  "Mayorista",
  "Distribuidor",
  "Importador",
  "Al detal"
];

const SECTORS = {
  "Productos": ["Alimentos", "Ferretería", "Tecnología", "Textil", "Construcción", "Pinturas"],
  "Servicios": ["Logística", "Mantenimiento", "Consultoría", "Limpieza", "Electricidad", "Carpintería"]
};

const MOCK_PROVIDERS: Provider[] = [
  { 
    id: '1', 
    name: 'Hierros Vzla', 
    rating: 4.8, 
    category: 'Construcción', 
    image: 'https://picsum.photos/seed/hierros/100/100',
    isVerified: true,
    transactions: 1540,
    antiquity: '5 años',
    responseTime: '2 horas',
    location: 'Valencia, Carabobo',
    type: 'Fabricante',
    initials: 'HV'
  },
  { 
    id: '2', 
    name: 'Suministros Industriales C.A', 
    rating: 4.5, 
    category: 'Ferretería', 
    image: 'https://picsum.photos/seed/ferre/100/100',
    isVerified: true,
    transactions: 890,
    antiquity: '3 años',
    responseTime: '4 horas',
    location: 'Maracaibo, Zulia',
    type: 'Mayorista',
    initials: 'SI'
  },
  { 
    id: '3', 
    name: 'ConstruTodo', 
    rating: 3.9, 
    category: 'Construcción', 
    image: 'https://picsum.photos/seed/constru/100/100',
    isVerified: false,
    transactions: 120,
    antiquity: '1 año',
    responseTime: '12 horas',
    location: 'Baruta, Miranda',
    type: 'Distribuidor',
    initials: 'CT'
  },
  { 
    id: '4', 
    name: 'Pinturas del Caribe', 
    rating: 4.9, 
    category: 'Pinturas', 
    image: 'https://picsum.photos/seed/paint/100/100',
    isVerified: true,
    transactions: 3200,
    antiquity: '10 años',
    responseTime: '1 hora',
    location: 'Chacao, Miranda',
    type: 'Fabricante',
    initials: 'PC'
  },
  { 
    id: '5', 
    name: 'Electricidad Total', 
    rating: 4.2, 
    category: 'Electricidad', 
    image: 'https://picsum.photos/seed/elec/100/100',
    isVerified: false,
    transactions: 450,
    antiquity: '2 años',
    responseTime: '6 horas',
    location: 'Libertador, Distrito Capital',
    type: 'Al detal',
    initials: 'ET'
  },
  { 
    id: '6', 
    name: 'Maderas El Roble', 
    rating: 4.6, 
    category: 'Carpintería', 
    image: 'https://picsum.photos/seed/wood/100/100',
    isVerified: true,
    transactions: 2100,
    antiquity: '8 años',
    responseTime: '3 horas',
    location: 'Iribarren, Lara',
    type: 'Importador',
    initials: 'MR'
  },
];

export default function Providers({ setActiveTab }: { setActiveTab?: (tab: string) => void }) {
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{id: string, name: string, price: number} | null>(null);
  const [productSearch, setProductSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedMunicipality, setSelectedMunicipality] = useState('');
  const [selectedCompanyType, setSelectedCompanyType] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedPaymentTerm, setSelectedPaymentTerm] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Simulate network delay for loading Skeletons
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Filter Logic
  const filteredProviders = useMemo(() => {
    return MOCK_PROVIDERS.filter(provider => {
      const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            provider.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesState = selectedState ? provider.location?.includes(selectedState) : true;
      const matchesMunicipality = selectedMunicipality ? provider.location?.includes(selectedMunicipality) : true;
      const matchesType = selectedCompanyType ? provider.type === selectedCompanyType : true;
      const matchesSector = selectedSector ? provider.category === selectedSector : true;
      const matchesVerified = onlyVerified ? provider.isVerified : true;

      return matchesSearch && matchesState && matchesMunicipality && matchesType && matchesSector && matchesVerified;
    });
  }, [searchTerm, selectedState, selectedMunicipality, selectedCompanyType, selectedSector, onlyVerified]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProviders.length / itemsPerPage);
  const currentProviders = filteredProviders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const filteredInventory = useMemo(() => {
    return MOCK_INVENTORY.filter(item => item.name.toLowerCase().includes(productSearch.toLowerCase()));
  }, [productSearch]);

  const handleCotizar = (provider: Provider) => {
    setSelectedProvider(provider);
    setIsDrawerOpen(true);
    setSelectedProduct(null);
    setProductSearch('');
  };

  return (
    <div className="space-y-8">
      {/* Search & Filters Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-6">
        {/* Top Row: Search and Verified Toggle */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o palabra clave..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          
          {/* Verified Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-dark-contrast">Solo Verificados</span>
            <Tooltip text="Mostrar solo empresas verificadas por Bitobbu">
              <button 
                onClick={() => setOnlyVerified(!onlyVerified)}
                className={`w-12 h-6 rounded-full transition-colors duration-300 ease-in-out relative ${onlyVerified ? 'bg-primary' : 'bg-slate-200'} cursor-pointer`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${onlyVerified ? 'left-7' : 'left-1'}`} />
              </button>
            </Tooltip>
          </div>
        </div>

        {/* Bottom Row: Advanced Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Location: State */}
          <div className="relative group">
            <Tooltip text="Filtrar por el estado donde opera la empresa">
              <div className="relative w-full">
                <select 
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    setSelectedMunicipality(''); // Reset municipality when state changes
                  }}
                  className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="">Todos los Estados</option>
                  {Object.keys(VENEZUELA_STATES).map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
              </div>
            </Tooltip>
          </div>

          {/* Location: Municipality */}
          <div className="relative">
            <select 
              value={selectedMunicipality}
              onChange={(e) => setSelectedMunicipality(e.target.value)}
              disabled={!selectedState}
              className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">Todos los Municipios</option>
              {selectedState && VENEZUELA_STATES[selectedState as keyof typeof VENEZUELA_STATES].map(mun => (
                <option key={mun} value={mun}>{mun}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>

          {/* Company Type */}
          <div className="relative">
            <select 
              value={selectedCompanyType}
              onChange={(e) => setSelectedCompanyType(e.target.value)}
              className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="">Tipo de Empresa</option>
              {COMPANY_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>

          {/* Sector (Grouped) */}
          <div className="relative">
            <select 
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="">Todos los Sectores</option>
              <optgroup label="📁 Productos">
                {SECTORS["Productos"].map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </optgroup>
              <optgroup label="🛠️ Servicios">
                {SECTORS["Servicios"].map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </optgroup>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* Advanced Filters Toggle & View Toggle Cluster */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4 ml-auto">
            <button 
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-dark-contrast transition-colors duration-300 ease-in-out"
            >
              <Filter size={16} className="text-primary" />
              {showAdvancedFilters ? 'Ocultar Filtros Avanzados' : 'Filtros Avanzados'}
            </button>

            {/* View Toggle - Hidden on Mobile/Tablet */}
            <div className="hidden lg:flex bg-white border border-slate-200 rounded-lg p-1 gap-1">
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
        </div>

        {/* Advanced Filters Section */}
        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <select 
                    value={selectedPaymentTerm}
                    onChange={(e) => setSelectedPaymentTerm(e.target.value)}
                    className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Condiciones de Pago</option>
                    <option value="Contado">Contado</option>
                    <option value="Crédito a 15 días">Crédito a 15 días</option>
                    <option value="Crédito a 30 días">Crédito a 30 días</option>
                    <option value="Crédito a 60 días">Crédito a 60 días</option>
                    <option value="Anticipado">Anticipado</option>
                    <option value="Negociable">Negociable</option>
                    <option value="Pago Mixto">Pago Mixto (Divisas / Bs)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
                <div className="relative">
                  <select 
                    value={selectedRating}
                    onChange={(e) => setSelectedRating(e.target.value)}
                    className="w-full appearance-none pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Calificación Mínima</option>
                    <option value="4.5">4.5 Estrellas o más</option>
                    <option value="4.0">4.0 Estrellas o más</option>
                    <option value="3.5">3.5 Estrellas o más</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Providers List */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {isLoading ? (
            [...Array(6)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col h-[280px]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-slate-200 animate-pulse shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-5 bg-slate-200 rounded animate-pulse w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-1/4"></div>
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-3 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="h-3 bg-slate-200 rounded animate-pulse w-full"></div>
                  <div className="h-3 bg-slate-200 rounded animate-pulse w-5/6"></div>
                  <div className="h-3 bg-slate-200 rounded animate-pulse w-4/6"></div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <div className="h-10 bg-slate-200 rounded-xl animate-pulse"></div>
                  <div className="h-10 bg-slate-200 rounded-xl animate-pulse"></div>
                </div>
              </div>
            ))
          ) : (
            currentProviders.map((provider) => (
              <motion.div 
                key={provider.id}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(1,45,97,0.1)] hover:shadow-[#111111]/5"
              >
                {/* Header: Image, Name, Badge */}
                <div className="flex items-start gap-4 mb-4">
                  {provider.image ? (
                    <img 
                      src={provider.image} 
                      alt={provider.name} 
                      className="w-16 h-16 rounded-xl object-cover border border-slate-50 shrink-0"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-xl text-slate-400 shrink-0">
                      {provider.initials}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-dark-contrast truncate">{provider.name}</h4>
                      {provider.isVerified && (
                        <CheckCircle2 size={16} className="text-blue-500 shrink-0" />
                      )}
                    </div>
                    <div 
                      className="flex items-center gap-1 text-yellow-500 mb-1 cursor-pointer hover:underline"
                      onClick={() => {
                        setSelectedProvider(provider);
                        setIsReviewsModalOpen(true);
                      }}
                    >
                      <Star size={12} className="fill-current" />
                      <span className="text-xs font-bold text-dark-contrast">{provider.rating}</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md">
                      {provider.type} • {provider.category}
                    </span>
                  </div>
                </div>

                {/* Confidence Data */}
                <div className="space-y-2 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin size={14} className="text-slate-400" />
                    <span className="text-slate-600 truncate">{provider.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Briefcase size={14} className="text-slate-400" />
                    <span className="text-slate-600">
                      <strong className="text-dark-contrast">{provider.transactions}</strong> {provider.transactions === 1 ? 'transacción completada' : 'transacciones completadas'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-slate-600">
                      Activo desde hace <strong className="text-dark-contrast">{provider.antiquity}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <MessageSquare size={14} className="text-slate-400" />
                    <span className="text-slate-600">
                      Responde en <strong className="text-dark-contrast">{provider.responseTime}</strong>
                    </span>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button 
                    onClick={() => setActiveTab && setActiveTab('perfil-publico')}
                    className="py-2.5 bg-transparent hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors duration-300 ease-in-out"
                  >
                    Ver perfil
                  </button>
                  <button 
                    onClick={() => handleCotizar(provider)}
                    className="py-2.5 bg-primary hover:opacity-90 text-slate-900 text-xs font-semibold rounded-xl transition-colors duration-300 ease-in-out"
                  >
                    Cotizar
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Proveedor</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Calificación</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Ubicación</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Transacciones</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-200 animate-pulse shrink-0"></div>
                          <div className="space-y-2">
                            <div className="h-4 bg-slate-200 rounded animate-pulse w-32"></div>
                            <div className="h-3 bg-slate-200 rounded animate-pulse w-24"></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-12"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-24"></div></td>
                      <td className="px-6 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16"></div></td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <div className="w-20 h-8 bg-slate-200 rounded-xl animate-pulse"></div>
                          <div className="w-20 h-8 bg-slate-200 rounded-xl animate-pulse"></div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  currentProviders.map((provider) => (
                    <tr key={provider.id} className="hover:bg-slate-50/50 transition-colors duration-300 ease-in-out">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-400 shrink-0 overflow-hidden border border-slate-50">
                            {provider.image ? (
                              <img src={provider.image} alt={provider.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                            ) : provider.initials}
                          </div>
                          <div>
                            <div className="flex items-center gap-1">
                              <p className="text-sm font-bold text-dark-contrast">{provider.name}</p>
                              {provider.isVerified && <CheckCircle2 size={14} className="text-blue-500" />}
                            </div>
                            <p className="text-[10px] font-bold text-text-secondary uppercase">{provider.type} • {provider.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div 
                          className="flex items-center gap-1 text-yellow-500 cursor-pointer hover:underline"
                          onClick={() => {
                            setSelectedProvider(provider);
                            setIsReviewsModalOpen(true);
                          }}
                        >
                          <Star size={14} className="fill-current" />
                          <span className="text-sm font-bold text-dark-contrast">{provider.rating}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-primary">{provider.location}</td>
                      <td className="px-6 py-4 text-sm font-medium text-dark-contrast">{provider.transactions}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end items-center gap-2">
                          <button 
                            onClick={() => setActiveTab && setActiveTab('perfil-publico')}
                            className="px-4 py-2 bg-transparent hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors duration-300 ease-in-out"
                          >
                            Ver perfil
                          </button>
                          <button 
                            onClick={() => handleCotizar(provider)}
                            className="px-4 py-2 bg-primary hover:opacity-90 text-slate-900 text-xs font-semibold rounded-xl transition-colors duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
                          >
                            Cotizar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-dark-contrast hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} />
          </button>
          
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-lg text-sm font-bold transition-colors duration-300 ease-in-out ${
                currentPage === i + 1 
                  ? 'bg-dark-contrast text-white' 
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-dark-contrast hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Modal / Drawer (Enviar Cotización) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop for Desktop */}
            {isDesktop && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsDrawerOpen(false)}
                className="fixed inset-0 bg-[#111111]/20 backdrop-blur-md z-[90]"
              />
            )}

            <motion.div 
              initial={isDesktop ? { x: '100%' } : { opacity: 0 }}
              animate={isDesktop ? { x: 0 } : { opacity: 1 }}
              exit={isDesktop ? { x: '100%' } : { opacity: 0 }}
              transition={isDesktop ? { type: 'spring', damping: 25, stiffness: 200 } : { duration: 0.2 }}
              className={`fixed z-[100] flex flex-col bg-white ${
                isDesktop 
                  ? 'right-0 top-0 h-screen w-[450px] shadow-[0_30px_80px_rgba(1,45,97,0.12)]' 
                  : 'inset-0 overflow-hidden'
              }`}
            >
              <div className={`flex-1 flex flex-col ${!isDesktop ? 'max-w-4xl mx-auto w-full' : 'w-full'} h-full bg-white relative`}>
                <div className={`${isDesktop ? 'p-6' : 'p-6 md:p-8'} border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10`}>
                  <div>
                    <h3 className={`${isDesktop ? 'text-lg' : 'text-2xl'} font-bold text-dark-contrast`}>Nueva Cotización</h3>
                    <p className={`${isDesktop ? 'text-xs' : 'text-sm'} font-medium text-text-secondary`}>Proveedor: {selectedProvider?.name}</p>
                  </div>
                  <button 
                    onClick={() => setIsDrawerOpen(false)}
                    className={`${isDesktop ? 'p-2 hover:bg-slate-100 rounded-lg' : 'p-3 hover:bg-slate-100 rounded-full'} transition-colors duration-300 ease-in-out`}
                  >
                    <X size={isDesktop ? 20 : 28} />
                  </button>
                </div>

                <div className={`flex-1 overflow-y-auto ${isDesktop ? 'p-6 space-y-6' : 'p-6 md:p-10 space-y-8'} scrollbar-hide`}>
                  {/* Product Selection */}
                  <div className={`${isDesktop ? 'space-y-2' : 'space-y-3'} relative`}>
                    <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>
                      Seleccionar Producto <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <ShoppingBag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={isDesktop ? 18 : 20} />
                      <input 
                        type="text"
                        placeholder="Buscar en el inventario del proveedor..."
                        value={productSearch}
                        onChange={(e) => {
                          setProductSearch(e.target.value);
                          setSelectedProduct(null);
                        }}
                        className={`w-full ${isDesktop ? 'pl-11 pr-4 py-3 rounded-xl text-sm' : 'pl-12 pr-4 py-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 ease-in-out`}
                      />
                    </div>
                    
                    {productSearch && !selectedProduct && (
                      <div className={`absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 ${isDesktop ? 'rounded-xl' : 'rounded-2xl'} shadow-[0_25px_60px_rgba(1,45,97,0.1)] z-20 max-h-64 overflow-y-auto`}>
                        {filteredInventory.length > 0 ? (
                          filteredInventory.map(item => (
                            <button
                              key={item.id}
                              onClick={() => {
                                setSelectedProduct(item);
                                setProductSearch(item.name);
                              }}
                              className={`w-full text-left ${isDesktop ? 'px-4 py-3' : 'px-6 py-4'} hover:bg-slate-50 border-b border-slate-50 last:border-0 flex justify-between items-center transition-colors duration-300 ease-in-out`}
                            >
                              <span className={`${isDesktop ? 'text-sm' : 'text-base'} font-medium text-dark-contrast`}>{item.name}</span>
                              <span className={`${isDesktop ? 'text-xs' : 'text-sm'} font-bold text-primary`}>${item.price.toFixed(2)}</span>
                            </button>
                          ))
                        ) : (
                          <div className="px-6 py-4 text-sm text-slate-400 text-center">
                            No se encontraron productos
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quantity and Unit */}
                  <div className={`grid ${isDesktop ? 'grid-cols-2 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Cantidad <span className="text-red-500">*</span></label>
                      <input type="number" min="1" defaultValue="1" className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 ease-in-out`} />
                    </div>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Unidad <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <select className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-all duration-300 ease-in-out`}>
                          <option>Unidades</option>
                          <option>Sacos</option>
                          <option>Toneladas</option>
                          <option>Metros</option>
                          <option>Litros</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={isDesktop ? 16 : 20} />
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location */}
                  <div className={`grid ${isDesktop ? 'grid-cols-2 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Estado de Entrega <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <select className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-all duration-300 ease-in-out`}>
                          <option value="">Seleccionar...</option>
                          {Object.keys(VENEZUELA_STATES).map(state => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={isDesktop ? 16 : 20} />
                      </div>
                    </div>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Municipio <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <select className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-all duration-300 ease-in-out`}>
                          <option value="">Seleccionar...</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={isDesktop ? 16 : 20} />
                      </div>
                    </div>
                  </div>

                  {/* Payment and Deadline */}
                  <div className={`grid ${isDesktop ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Condiciones de Pago <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <select className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-all duration-300 ease-in-out`}>
                          <option>Contado</option>
                          <option>Crédito 15 días</option>
                          <option>Crédito 30 días</option>
                          <option>Pago Mixto</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={isDesktop ? 16 : 20} />
                      </div>
                    </div>
                    <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                      <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Límite para recibir ofertas <span className="text-red-500">*</span></label>
                      <input type="date" className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm' : 'p-4 rounded-2xl text-base'} bg-slate-50 border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 ease-in-out`} />
                    </div>
                  </div>

                  {/* Detailed Description */}
                  <div className={isDesktop ? 'space-y-2' : 'space-y-3'}>
                    <label className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-dark-contrast`}>Descripción Detallada <span className="text-red-500">*</span></label>
                    <textarea 
                      placeholder="Especificaciones técnicas, requerimientos de empaque, etc."
                      className={`w-full ${isDesktop ? 'p-3 rounded-xl text-sm h-32' : 'p-4 rounded-2xl text-base h-40'} bg-slate-50 border border-slate-200 resize-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 ease-in-out`}
                    />
                  </div>
                </div>

                <div className={`${isDesktop ? 'p-6 bg-slate-50/50' : 'p-6 md:p-10 bg-white'} border-t border-slate-100 sticky bottom-0`}>
                  <div className={`${!isDesktop ? 'max-w-4xl mx-auto w-full' : 'w-full'}`}>
                    <div className={`flex justify-between items-center ${isDesktop ? 'mb-6' : 'mb-8'}`}>
                      <span className={`${isDesktop ? 'text-sm' : 'text-base'} font-bold text-text-secondary`}>Subtotal Estimado</span>
                      <span className={`${isDesktop ? 'text-lg' : 'text-3xl'} font-bold text-dark-contrast`}>
                        ${selectedProduct ? selectedProduct.price.toFixed(2) : '0.00'}
                      </span>
                    </div>
                    <button 
                      onClick={() => {
                        toast.success('Solicitud enviada al proveedor');
                        setIsDrawerOpen(false);
                      }}
                      disabled={!selectedProduct}
                      className={`w-full bg-primary hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-dark-contrast font-bold ${isDesktop ? 'py-4 rounded-xl' : 'py-5 rounded-2xl text-lg'} transition-all duration-300 ease-in-out shadow-[0_20px_50px_rgba(1,45,97,0.08)] shadow-primary/20`}
                    >
                      Enviar Solicitud
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <ReviewsModal 
        isOpen={isReviewsModalOpen}
        onClose={() => setIsReviewsModalOpen(false)}
        providerName={selectedProvider?.name || ''}
        reviews={[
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
        ]}
      />
    </div>
  );
}
