import { 
  LayoutGrid, 
  FileText, 
  Tag, 
  UserRound, 
  Building2, 
  ShoppingBag, 
  MessageCircle, 
  Plus,
  ChevronRight,
  Rocket,
  CircleDollarSign,
  Briefcase,
  TrendingUp,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';
import Tooltip from './Tooltip';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  onRequestQuote: () => void;
  onOpenReferral: () => void;
  onNavigateToVerification: () => void;
}

const menuItems = [
  { id: 'resumen', label: 'Resumen', icon: LayoutGrid },
  { id: 'analisis', label: 'Análisis', icon: TrendingUp },
  { id: 'solicitudes', label: 'Mis Solicitudes', icon: FileText },
  { id: 'posibles-clientes', label: 'Clientes', icon: Briefcase },
  { id: 'proveedores', label: '¿Cómo funciona?', icon: Building2 },
  { id: 'mi-vitrina', label: 'Mi Vitrina', icon: ShoppingBag },
  { id: 'mensajes', label: 'Mensajes', icon: MessageCircle },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];

export default function Sidebar({ activeTab, setActiveTab, isCollapsed, onRequestQuote, onOpenReferral, onNavigateToVerification }: SidebarProps) {
  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? 88 : 256 }}
      className="h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-40 overflow-y-auto scrollbar-hide overflow-x-hidden"
    >
      <div className={`p-6 flex flex-col h-full ${isCollapsed ? 'items-center' : ''}`}>
        {/* Logo */}
        <div className={`mb-8 flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
          <Logo collapsed={isCollapsed} />
        </div>

        {/* Action Button */}
        <button 
          onClick={onRequestQuote}
          className={`bg-primary hover:opacity-90 text-dark-contrast font-bold py-3 rounded-2xl flex items-center justify-center gap-2 mb-8 transition-all duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)] text-sm shrink-0 ${isCollapsed ? 'w-12 h-12 px-0' : 'w-full px-4'}`}
        >
          <Plus size={18} strokeWidth={3} />
          {!isCollapsed && <span>Solicitar Cotización</span>}
        </button>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 py-2 rounded-xl font-semibold transition-colors duration-300 ease-in-out shrink-0 ${
                isCollapsed ? 'justify-center w-12 h-12 px-0 mx-auto' : 'w-full px-4'
              } ${
                activeTab === item.id 
                  ? 'bg-primary/10 text-dark-contrast' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-dark-contrast'
              }`}
              title={isCollapsed ? item.label : ''}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-dark-contrast' : 'text-slate-400'} />
              {!isCollapsed && <span className="text-sm truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer Widgets */}
        {!isCollapsed ? (
          <div className="mt-8 space-y-4">
            {/* Confidence Level */}
            <div className="bg-white border border-slate-100 p-4 rounded-2xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-dark-contrast">Nivel de Confianza</span>
                <span className="text-xs font-bold" style={{ color: 'rgb(143 179 31)' }}>60%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-primary h-full"
                  style={{ backgroundColor: 'rgb(143 179 31)' }}
                />
              </div>
              <button 
                onClick={onNavigateToVerification}
                className="text-[10px] font-bold flex items-center gap-1 hover:underline" style={{ color: 'rgb(143 179 31)' }}
              >
                Completa tu perfil para vender <ChevronRight size={10} />
              </button>
            </div>

            {/* Premium Card */}
            <div className="bg-white/10 p-5 rounded-3xl space-y-4">
              <div className="inline-block border border-primary/30 rounded-full px-3 py-1">
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider">Premium</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-bold text-sm">Actualiza a Premium</h4>
                <p className="text-slate-400 text-[10px] leading-tight">Accede a todas las funciones exclusivas</p>
              </div>
              <button className="w-full bg-primary hover:opacity-90 text-dark-contrast font-bold py-2.5 rounded-xl text-xs transition-all duration-300 ease-in-out flex items-center justify-center gap-2">
                <Rocket size={14} />
                <span>Mejorar Plan</span>
              </button>
              <div 
                className="flex items-center justify-center gap-2 text-white/60 text-[10px] font-medium cursor-pointer hover:text-white transition-colors duration-300 ease-in-out"
                onClick={onOpenReferral}
              >
                <span>🎁</span>
                <span>Invita y gana un mes gratis</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center gap-4">
            <Tooltip text="Nivel de Confianza (60%)" icon={false}>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold cursor-pointer" style={{ color: 'rgb(143 179 31)' }} onClick={onNavigateToVerification}>
                60%
              </div>
            </Tooltip>
            <Tooltip text="Invita y gana un mes gratis" icon={false}>
              <div 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-primary cursor-pointer hover:bg-white/20 transition-colors duration-300 ease-in-out" 
                onClick={onOpenReferral}
              >
                <span className="text-lg">🎁</span>
              </div>
            </Tooltip>
            <Tooltip text="Mejorar Plan Premium" icon={false}>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-primary cursor-pointer hover:bg-white/20 transition-colors duration-300 ease-in-out">
                <Rocket size={16} />
              </div>
            </Tooltip>
          </div>
        )}
      </div>
    </motion.div>
  );
}
