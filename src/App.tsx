import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Landing from './components/Landing';
import Sidebar from './components/Sidebar';
import KPICard from './components/KPICard';
import DashboardTables from './components/DashboardTables';
import Providers from './components/Providers';
import MyRequests from './components/MyRequests';
import RequestDetail from './components/RequestDetail';
import OfferDetail from './components/OfferDetail';
import Negotiation from './components/Negotiation';
import Negotiations from './components/Negotiations';
import RequestQuoteWizard from './components/RequestQuoteWizard';
import PotentialClients from './components/PotentialClients';
import Configuracion from './components/Configuracion';
import MiVitrina from './components/MiVitrina';
import PublicProfile from './components/PublicProfile';
import Analisis from './components/Analisis';
import { Quote, Offer, RequestItem, DetailedOffer } from './types';
import { Bell, Search, User, LayoutDashboard, Moon, ChevronDown, Menu, Home, Store, Plus, MessageSquare, Briefcase, FileText, ShoppingBag, Settings, HelpCircle, LogOut, Building2, ShieldCheck, AlertTriangle, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';
import Tooltip from './components/Tooltip';

const MOCK_QUOTES: Quote[] = [
  { id: '1', product: 'Cabillas de 1/2"', status: 'Activo', offersCount: 3, date: '05 Abr, 2026' },
  { id: '2', product: 'Cemento Portland (Saco 42kg)', status: 'Concretada', offersCount: 8, date: '02 Abr, 2026' },
  { id: '3', product: 'Pintura Elastómerica Blanca', status: 'Activo', offersCount: 5, date: '01 Abr, 2026' },
  { id: '4', product: 'Tubería PVC 4"', status: 'Activo', offersCount: 2, date: '30 Mar, 2026' },
];

const MOCK_OFFERS: Offer[] = [
  { id: '1', provider: 'Hierros Vzla', rating: 5, product: 'Cabillas de 1/2"', price: 18.50, currency: '$' },
  { id: '2', provider: 'Suministros Industriales C.A', rating: 4, product: 'Cabillas de 1/2"', price: 21.00, currency: '$' },
  { id: '3', provider: 'ConstruTodo', rating: 3, product: 'Cabillas de 1/2"', price: 19.80, currency: '$' },
  { id: '4', provider: 'Pinturas del Caribe', rating: 5, product: 'Pintura Elastómerica', price: 45.00, currency: '$' },
];

export default function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('resumen');
  const [currentView, setCurrentView] = useState<'list' | 'requestDetail' | 'offerDetail' | 'negotiation' | 'requestQuote' | 'verificacion'>('list');
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<DetailedOffer | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [dashboardRole, setDashboardRole] = useState<'comprador' | 'proveedor'>('comprador');

  // Business Logic: Prioritize offers by provider rating
  const sortedOffers = useMemo(() => {
    return [...MOCK_OFFERS].sort((a, b) => b.rating - a.rating);
  }, []);

  const handleViewRequest = (request: RequestItem) => {
    setSelectedRequest(request);
    setCurrentView('requestDetail');
  };

  const handleViewOffer = (offer: DetailedOffer) => {
    setSelectedOffer(offer);
    setCurrentView('offerDetail');
  };

  const handleStartNegotiation = (offer: DetailedOffer) => {
    setSelectedOffer(offer);
    setCurrentView('negotiation');
  };

  const handleBackToRequests = () => {
    setCurrentView('list');
    setSelectedRequest(null);
  };

  const handleBackToRequestDetail = () => {
    setCurrentView('requestDetail');
    setSelectedOffer(null);
  };

  const handleRequestQuote = () => {
    setActiveTab('solicitudes');
    setCurrentView('requestQuote');
  };

  const handleQuoteSubmitted = () => {
    setCurrentView('list');
  };

  const renderContent = () => {
    if (activeTab === 'solicitudes') {
      if (currentView === 'requestQuote') {
        return (
          <RequestQuoteWizard 
            onBack={() => setCurrentView('list')}
            onSubmit={handleQuoteSubmitted}
          />
        );
      }
      if (currentView === 'requestDetail' && selectedRequest) {
        return (
          <RequestDetail 
            request={selectedRequest} 
            onBack={handleBackToRequests} 
            onViewOffer={handleViewOffer}
            onNegotiate={handleStartNegotiation}
          />
        );
      }
      if (currentView === 'offerDetail' && selectedRequest && selectedOffer) {
        return (
          <OfferDetail 
            request={selectedRequest} 
            offer={selectedOffer} 
            onBack={handleBackToRequestDetail}
            onNegotiate={() => handleStartNegotiation(selectedOffer)}
          />
        );
      }
      if (currentView === 'negotiation' && selectedRequest && selectedOffer) {
        return (
          <Negotiation 
            request={selectedRequest} 
            offer={selectedOffer} 
            onBack={handleBackToRequestDetail}
          />
        );
      }
      return (
        <MyRequests 
          onViewRequest={handleViewRequest} 
          onNegotiate={(request, offer) => {
            setSelectedRequest(request);
            handleStartNegotiation(offer);
          }}
          onRequestQuote={handleRequestQuote}
        />
      );
    }

    switch (activeTab) {
      case 'resumen':
        return (
          <div className="space-y-10">
            {/* Role Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-dark-contrast">Resumen de Actividad</h3>
                <p className="text-sm text-text-secondary">Visualizando métricas como {dashboardRole === 'comprador' ? 'Comprador' : 'Proveedor'}</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
                <button 
                  onClick={() => setDashboardRole('comprador')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${dashboardRole === 'comprador' ? 'bg-white text-dark-contrast shadow-sm' : 'text-text-secondary hover:text-dark-contrast'}`}
                >
                  Vista Comprador
                </button>
                <button 
                  onClick={() => setDashboardRole('proveedor')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${dashboardRole === 'proveedor' ? 'bg-white text-dark-contrast shadow-sm' : 'text-text-secondary hover:text-dark-contrast'}`}
                >
                  Vista Proveedor
                </button>
              </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardRole === 'comprador' ? (
                <>
                  <KPICard 
                    label="Solicitudes Generadas" 
                    value="12" 
                    change="+15%" 
                    isPositive={true} 
                    tooltip="Cantidad de listas de requerimientos o productos que has lanzado al mercado para buscar proveedores."
                  />
                  <KPICard 
                    label="Cotizaciones Recibidas" 
                    value="48" 
                    change="+8%" 
                    isPositive={true} 
                    tooltip="Total de ofertas de precio y disponibilidad que has recibido por parte de los proveedores activos."
                  />
                  <KPICard 
                    label="Compras Generadas" 
                    value="5" 
                    change="-2%" 
                    isPositive={false} 
                    tooltip="Número de órdenes que has decidido cerrar y adjudicar a un proveedor tras comparar opciones."
                  />
                  <KPICard 
                    label="Ahorro Estimado" 
                    value="$1,240" 
                    isPositive={true} 
                    change="+12%"
                    tooltip="Diferencia monetaria en USD entre el precio promedio del mercado y el precio que lograste conseguir en Bitobbu."
                  />
                </>
              ) : (
                <>
                  <KPICard 
                    label="Solicitudes Recibidas" 
                    value="34" 
                    change="+20%" 
                    isPositive={true} 
                    tooltip="Cantidad de pedidos que los compradores han publicado en tus categorías y que están listos para recibir tu oferta."
                  />
                  <KPICard 
                    label="Cotizaciones Creadas" 
                    value="21" 
                    change="+12%" 
                    isPositive={true} 
                    tooltip="Total de ofertas de precio que has enviado formalmente a los compradores como respuesta a sus solicitudes."
                  />
                  <KPICard 
                    label="Ventas Generadas" 
                    value="8" 
                    change="+5%" 
                    isPositive={true} 
                    tooltip="Número total de negocios donde el comprador aceptó tu oferta y se confirmó la transacción."
                  />
                  <KPICard 
                    label="Ingresos Generados" 
                    value="$4,850" 
                    isPositive={true} 
                    change="+18%"
                    tooltip="Valor total acumulado en USD de todas tus ventas cerradas con éxito dentro de Bitobbu."
                  />
                </>
              )}
            </div>

            {/* Tables Section */}
            <DashboardTables />
          </div>
        );
      case 'analisis':
        return <Analisis />;
      case 'proveedores':
        return <Providers setActiveTab={setActiveTab} />;
      case 'posibles-clientes':
        return <PotentialClients />;
      case 'mensajes':
        return <Negotiations onChatActiveChange={setIsChatActive} />;
      case 'configuracion':
        return <Configuracion initialTab={currentView === 'verificacion' ? 'verificacion' : 'empresa'} />;
      case 'mi-vitrina':
        return <MiVitrina setActiveTab={setActiveTab} />;
      case 'perfil-publico':
        return <PublicProfile setActiveTab={setActiveTab} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
              <LayoutDashboard size={40} />
            </div>
            <h3 className="text-xl font-bold text-dark-contrast mb-2">Módulo en Desarrollo</h3>
            <p className="text-text-secondary max-w-md">Estamos trabajando para traerte la mejor experiencia en el módulo de {activeTab}.</p>
          </div>
        );
    }
  };

  const getHeaderTitle = () => {
    if (activeTab === 'solicitudes') {
      if (currentView === 'requestQuote') return 'Nueva Solicitud';
      if (currentView === 'requestDetail') return 'Detalle de Solicitud';
      if (currentView === 'offerDetail') return 'Detalle de Oferta';
      if (currentView === 'negotiation') return 'Negociación en Curso';
      return 'Mis Solicitudes';
    }
    if (activeTab === 'mensajes') return 'Mensajes';
    if (activeTab === 'posibles-clientes') return 'Clientes';
    if (activeTab === 'analisis') return 'Análisis y Estadísticas';
    return activeTab === 'resumen' ? 'Dashboard' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
  };

  const getHeaderSubtitle = () => {
    if (activeTab === 'resumen') return "Monitorea tu actividad y el estado de tus negociaciones.";
    if (activeTab === 'analisis') return "Optimización de Caja y Riesgo vs Inteligencia de Ventas y Mercado.";
    if (activeTab === 'posibles-clientes') return "Encuentra y cotiza a empresas que buscan lo que ofreces.";
    if (activeTab === 'proveedores') return "Encuentra, filtra y evalúa aliados comerciales de confianza.";
    if (activeTab === 'solicitudes' && currentView === 'list') return "Gestiona y compara tus solicitudes de cotización.";
    if (activeTab === 'mensajes' && currentView === 'list') return null;
    return null;
  };

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [logoutCountdown, setLogoutCountdown] = useState(5);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const playNotificationSound = () => {
    // Base64 generic short notification 'ding' sound
    const audio = new Audio("data:audio/wav;base64,UklGRm4WAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoWAAD//wEA/v8CAP3/AwD8/wMA/P8DAPv/BAD6/wQA+v8FAPn/BQD4/wYA+P8GAPf/BwD3/wgA9v8IAPX/CQD1/woA9P8KAPP/CwDz/wwA8v8MAPL/DQDz/w0A8/8NAPP/DQDz/w0A8v8OAPI=");
    audio.play().catch(e => console.log('Audio playback prevented by browser policy'));
  };

  const notifications = [
    { id: 1, title: 'Cotización respondida', message: 'Válvula de Bola 2"', time: 'Hace 5 min', img: 'https://picsum.photos/seed/valve/100/100', isNew: true },
    { id: 2, title: 'Nuevo mensaje recibido', message: 'Jeanfran Valero te ha enviado un mensaje', time: 'Hace 1 hora', img: 'https://picsum.photos/seed/logo/100/100', isNew: true },
    { id: 3, title: 'Perfil al 60%', message: 'Completa tu información comercial', time: 'Hace 2 horas', isNew: false },
  ];

  // Toggle dark mode class on body
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLogoutModalOpen && logoutCountdown > 0) {
      timer = setTimeout(() => setLogoutCountdown(prev => prev - 1), 1000);
    } else if (isLogoutModalOpen && logoutCountdown === 0) {
      // Handle actual logout here
      setIsLogoutModalOpen(false);
      setLogoutCountdown(5);
      setIsAuthenticated(false);
    }
    return () => clearTimeout(timer);
  }, [isLogoutModalOpen, logoutCountdown]);

  const handleLogoutClick = () => {
    setIsLogoutModalOpen(true);
    setLogoutCountdown(5);
    setIsMobileMenuOpen(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('bitobbu.com/ref/bitobbu_team');
    setIsCopied(true);
    toast.success('Enlace copiado al portapapeles');
    setTimeout(() => setIsCopied(false), 2000);
  };
  const [isChatActive, setIsChatActive] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const width = window.innerWidth;
      setIsMobile(width < 1024); // Tablet and below
      setIsTablet(width >= 768 && width < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isAuthenticated) {
    return <Landing onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className={`h-screen bg-white flex ${isMobile ? 'pb-20' : ''} lg:pb-0 overflow-hidden`}>
      {!isMobile && (
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            if (tab === 'contacto') {
              navigate('/contacto');
              return;
            }
            setActiveTab(tab);
            setCurrentView('list');
          }} 
          isCollapsed={isSidebarCollapsed}
          onRequestQuote={handleRequestQuote}
          onOpenReferral={() => setIsReferralModalOpen(true)}
          onNavigateToVerification={() => {
            setActiveTab('configuracion');
            setCurrentView('verificacion');
          }}
        />
      )}
      
      <main className={`flex-1 w-full px-4 py-6 lg:p-10 transition-all duration-300 ${!isMobile && isSidebarCollapsed ? 'ml-[88px]' : !isMobile ? 'ml-64' : ''} ${activeTab === 'mensajes' ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        {/* Header */}
        {!isChatActive && activeTab !== 'mensajes' && (
          <header className="flex justify-between items-center mb-6 lg:mb-10 w-full">
            <div className="flex items-center gap-3 lg:gap-4">
              {!isMobile && (
                <button 
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="p-2 hover:bg-slate-50 rounded-lg text-text-secondary transition-colors"
                >
                  <Menu size={20} />
                </button>
              )}
              <div>
                <h2 className="text-xl font-bold text-dark-contrast">
                  {getHeaderTitle()}
                </h2>
                {getHeaderSubtitle() && (
                  <p className="text-sm text-text-secondary mt-0.5">
                    {getHeaderSubtitle()}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-4 lg:gap-6">
              <Tooltip text="Cambiar tema oscuro/claro" icon={false}>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="text-text-secondary hover:text-dark-contrast transition-colors hidden sm:block"
                >
                  <Moon size={20} />
                </button>
              </Tooltip>
              <Tooltip text="Centro de ayuda" icon={false}>
                <button className="text-text-secondary hover:text-dark-contrast transition-colors hidden sm:block">
                  <HelpCircle size={20} />
                </button>
              </Tooltip>
              <div className="relative">
                <Tooltip text="Notificaciones" icon={false}>
                  <button 
                    onClick={() => {
                      if (!isNotificationsOpen) playNotificationSound();
                      setIsNotificationsOpen(!isNotificationsOpen);
                    }}
                    className="text-text-secondary hover:text-dark-contrast transition-colors relative"
                  >
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-[#111111]">{notifications.filter(n => n.isNew).length}</span>
                  </button>
                </Tooltip>
                
                {isNotificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setIsNotificationsOpen(false)}
                    />
                    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden transform origin-top-right transition-all">
                      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-bold text-dark-contrast text-sm">Notificaciones</h3>
                        <button className="text-primary text-xs font-bold hover:underline">Marcar todas leídas</button>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto">
                        {notifications.map((notification) => (
                          <div 
                            key={notification.id} 
                            className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 ${notification.isNew ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
                            onClick={() => {
                              if (notification.title === 'Perfil al 60%') {
                                setActiveTab('configuracion');
                                setCurrentView('verificacion');
                              }
                              setIsNotificationsOpen(false);
                            }}
                          >
                            {notification.img ? (
                              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                                <img src={notification.img} alt="" className="w-full h-full object-cover" />
                              </div>
                            ) : (
                              <div className="w-10 h-10 rounded-lg shrink-0 bg-amber-100 text-amber-600 flex items-center justify-center">
                                <Bell size={18} />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-dark-contrast">{notification.title}</p>
                              <p className="text-xs text-text-secondary truncate mt-0.5">{notification.message}</p>
                              <p className="text-[10px] text-slate-400 mt-1 font-medium">{notification.time}</p>
                            </div>
                            {notification.isNew && (
                              <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                        <button className="text-xs font-bold text-text-secondary hover:text-dark-contrast transition-colors">Ver todas las notificaciones</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="flex items-center gap-3 pl-4 lg:pl-6 border-l border-slate-100 relative group">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-dark-contrast font-bold text-xs">
                  T
                </div>
                <div className="hidden sm:flex items-center gap-2 cursor-pointer">
                  <p className="text-sm font-bold text-dark-contrast group-hover:text-primary transition-colors">TechSupply ...</p>
                  <ChevronDown size={14} className="text-text-secondary" />
                </div>

                {/* Dropdown Menu */}
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="p-4 border-b border-slate-100">
                    <p className="text-sm font-bold text-dark-contrast">TechSupply Venezuela</p>
                    <p className="text-xs text-text-secondary">bitobbu.team@gmail.com</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <button 
                      onClick={() => setActiveTab('configuracion')}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-xl text-sm font-medium text-dark-contrast transition-colors"
                    >
                      <User size={16} className="text-slate-400" />
                      Editar Vitrina
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-xl text-sm font-medium text-dark-contrast transition-colors">
                      <ShieldCheck size={16} className="text-slate-400" />
                      Cambiar Contraseña
                    </button>
                    <button 
                      onClick={() => { setActiveTab('configuracion'); setCurrentView('list'); }}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-xl text-sm font-medium text-dark-contrast transition-colors"
                    >
                      <Settings size={16} className="text-slate-400" />
                      Configuración
                    </button>
                  </div>
                  <div className="p-2 border-t border-slate-100">
                    <button 
                      onClick={handleLogoutClick}
                      className="w-full flex items-center gap-3 px-3 py-2 hover:bg-red-50 rounded-xl text-sm font-medium text-red-500 transition-colors"
                    >
                      <LogOut size={16} />
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </header>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + currentView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Bar (Mobile/Tablet) */}
      {isMobile && (!isChatActive || isTablet) && (
        <>
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 pb-safe">
            <div className="flex items-center justify-around h-16 px-2">
              <button 
                onClick={() => { setActiveTab('resumen'); setCurrentView('list'); }}
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeTab === 'resumen' ? 'text-dark-contrast' : 'text-slate-400'}`}
              >
                <Home size={20} className={activeTab === 'resumen' ? 'fill-current' : ''} />
                <span className="text-[10px] font-bold">Inicio</span>
              </button>
              
              <button 
                onClick={() => { setActiveTab('posibles-clientes'); setCurrentView('list'); }}
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 ${activeTab === 'posibles-clientes' ? 'text-dark-contrast' : 'text-slate-400'}`}
              >
                <Briefcase size={20} className={activeTab === 'posibles-clientes' ? 'fill-current' : ''} />
                <span className="text-[10px] font-bold">Clientes</span>
              </button>

              {/* Central FAB */}
              <div className="relative -top-5">
                <button 
                  onClick={handleRequestQuote}
                  className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-dark-contrast shadow-lg shadow-primary/30 border-4 border-white"
                >
                  <Plus size={24} />
                </button>
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-700 whitespace-nowrap">Cotizar</span>
              </div>

              <button 
                onClick={() => { setActiveTab('mensajes'); setCurrentView('list'); }}
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 relative ${activeTab === 'mensajes' ? 'text-dark-contrast' : 'text-slate-400'}`}
              >
                <div className="relative">
                  <MessageSquare size={20} className={activeTab === 'mensajes' ? 'fill-current' : ''} />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 text-white text-[8px] font-bold flex items-center justify-center rounded-full border-2 border-white">2</span>
                </div>
                <span className="text-[10px] font-bold">Mensajes</span>
              </button>

              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="flex flex-col items-center justify-center w-16 h-full gap-1 text-slate-400"
              >
                <Menu size={20} />
                <span className="text-[10px] font-bold">Menú</span>
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Menu (Bottom Sheet) */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="fixed inset-0 bg-dark-contrast/40 backdrop-blur-sm z-50"
                />
                <motion.div 
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 pb-safe overflow-hidden flex flex-col max-h-[80vh]"
                >
                  <div className="p-4 flex justify-center border-b border-slate-50 shrink-0">
                    <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
                  </div>
                  <div className="p-4 overflow-y-auto">
                    <div className="space-y-1">
                      {/* Promotion Banner - Optimized */}
                      <button 
                        onClick={() => {
                          setIsReferralModalOpen(true);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 bg-lime-50 border border-lime-100 rounded-xl text-dark-contrast hover:bg-lime-100 transition-all mb-2"
                      >
                        <span className="text-lg">🎁</span>
                        <span className="text-sm font-bold text-slate-800">Invita y gana: Obtén un mes gratis</span>
                      </button>

                      <button 
                        onClick={() => { setActiveTab('proveedores'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold"
                      >
                        <Building2 size={20} className="text-slate-600" /> ¿Cómo funciona?
                      </button>
                      <button 
                        onClick={() => { setActiveTab('contacto'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold"
                      >
                        <Mail size={20} className="text-slate-600" /> Contacto
                      </button>
                      <button 
                        onClick={() => { setActiveTab('solicitudes'); setCurrentView('list'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold"
                      >
                        <FileText size={20} className="text-slate-600" /> Mis Solicitudes
                      </button>
                      <button 
                        onClick={() => { setActiveTab('mi-vitrina'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold"
                      >
                        <ShoppingBag size={20} className="text-slate-600" /> Mi Vitrina
                      </button>
                      <button 
                        onClick={() => { setActiveTab('configuracion'); setIsMobileMenuOpen(false); }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold"
                      >
                        <Settings size={20} className="text-slate-600" /> Configuración
                      </button>
                      <button className="w-full flex items-center gap-4 px-4 py-3 hover:bg-slate-50 rounded-xl text-dark-contrast font-semibold">
                        <HelpCircle size={20} className="text-slate-600" /> Soporte / Ayuda
                      </button>
                      <button 
                        onClick={handleLogoutClick}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-red-50 rounded-xl text-red-600 font-semibold mt-4"
                      >
                        <LogOut size={20} className="text-red-600" /> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {isLogoutModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-dark-contrast/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-white  rounded-3xl shadow-2xl z-[101] overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle size={32} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-dark-contrast dark:text-white mb-2">¿Cerrar Sesión?</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                  ¿Estás seguro que quieres salir de tu cuenta?
                </p>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      setIsLogoutModalOpen(false);
                      setLogoutCountdown(5);
                      setIsAuthenticated(false);
                    }}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
                  >
                    Sí, salir ahora ({logoutCountdown}s)
                  </button>
                  
                  <button 
                    onClick={() => {
                      setIsLogoutModalOpen(false);
                      setLogoutCountdown(5);
                    }}
                    className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-bold py-3.5 rounded-xl transition-all"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Referral Modal */}
      <AnimatePresence>
        {isReferralModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReferralModalOpen(false)}
              className="fixed inset-0 bg-dark-contrast/40 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-lime-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  🎁
                </div>
                <h3 className="text-xl font-bold text-dark-contrast mb-2">¡Invita a un colega!</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Comparte Bitobbu y ambos obtendrán un mes de plan Premium gratis cuando se registren.
                </p>
                
                <div className="space-y-4">
                  <div className="relative">
                    <input 
                      type="text" 
                      readOnly 
                      value="bitobbu.com/ref/bitobbu_team"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 focus:outline-none"
                    />
                    {isCopied && (
                      <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-contrast text-white text-[10px] px-2 py-1 rounded-md font-bold"
                      >
                        ¡Copiado!
                      </motion.span>
                    )}
                  </div>
                  
                  <button 
                    onClick={handleCopyLink}
                    className="w-full bg-primary hover:opacity-90 text-dark-contrast font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20"
                  >
                    Copiar enlace
                  </button>
                  
                  <button 
                    onClick={() => setIsReferralModalOpen(false)}
                    className="w-full text-slate-400 text-sm font-semibold hover:text-slate-600 transition-colors"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
