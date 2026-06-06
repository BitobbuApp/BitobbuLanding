import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Filter, ChevronLeft, MoreVertical, Paperclip, Send, 
  CheckCircle2, Package, Clock, FileText, Handshake, Truck, Star,
  AlertCircle, Download, Check, ChevronDown, ShieldCheck, Info, BellOff, Flag, X, Calendar
} from 'lucide-react';
import { ChatSession, ChatMessage, NegotiationStage, NegotiationPath } from '../types';

// Mock Data for Chats
const MOCK_CHATS: ChatSession[] = [
  {
    id: 'chat-1',
    providerId: 'prov-1',
    providerName: 'Distribuidora El Sol C.A.',
    providerInitials: 'DS',
    providerRating: 4.8,
    isVerified: true,
    rfqId: 'rfq-1',
    rfqTitle: 'Aceite Vegetal Refinado - 5L',
    rfqCategoryIcon: '📦',
    lastMessage: 'Confirmo disponibilidad de 500 cajas.',
    unreadCount: 2,
    stage: 'EN_NEGOCIACION',
    path: null,
    messages: [
      {
        id: 'm1',
        senderId: 'buyer',
        senderType: 'buyer',
        text: 'Hola, me interesa la cotización de $12.50 por unidad para las 500 cajas de Aceite Vegetal Refinado - 5L. ¿Tienen disponibilidad inmediata?',
        timestamp: '10:00 AM'
      },
      {
        id: 'm2',
        senderId: 'prov-1',
        senderType: 'provider',
        text: '¡Hola! Sí, confirmo disponibilidad de 500 cajas en nuestro almacén principal.',
        timestamp: '10:15 AM'
      }
    ]
  },
  {
    id: 'chat-2',
    providerId: 'prov-2',
    providerName: 'Ferretería Industrial Sur',
    providerInitials: 'FI',
    providerRating: 4.5,
    isVerified: true,
    rfqId: 'rfq-2',
    rfqTitle: 'Cemento Portland Tipo I',
    rfqCategoryIcon: '🏗️',
    lastMessage: 'La cotización formal ha sido adjuntada.',
    unreadCount: 0,
    stage: 'COTIZACION_FORMAL_RECIBIDA',
    path: 'A',
    messages: [
      {
        id: 'm1',
        senderId: 'buyer',
        senderType: 'buyer',
        text: 'Necesitamos 1000 sacos para la obra en Valencia.',
        timestamp: 'Ayer'
      },
      {
        id: 'm2',
        senderId: 'system',
        senderType: 'system',
        text: 'El comprador ha solicitado una Cotización Formal.',
        timestamp: 'Ayer'
      },
      {
        id: 'm3',
        senderId: 'prov-2',
        senderType: 'provider',
        text: 'Adjunto la cotización formal solicitada.',
        timestamp: 'Hoy 09:00 AM',
        attachment: {
          name: 'Cotizacion_1000_Sacos.pdf',
          url: '#',
          type: 'pdf'
        }
      }
    ]
  },
  {
    id: 'chat-3',
    providerId: 'prov-3',
    providerName: 'Logística Rápida C.A.',
    providerInitials: 'LR',
    providerRating: 4.9,
    isVerified: false,
    rfqId: 'rfq-3',
    rfqTitle: 'Servicio de Transporte Caracas-Maracaibo',
    rfqCategoryIcon: '🚚',
    lastMessage: 'El camión ya está en ruta.',
    unreadCount: 0,
    stage: 'EN_RUTA',
    path: 'B',
    dealTerms: {
      product: 'Servicio de Transporte Caracas-Maracaibo',
      quantity: '1 viaje (Gándola 30T)',
      pricePerUnit: 800,
      total: 800,
      deliveryDate: '10 Abr 2026',
      paymentMethod: 'Transferencia (50% adelanto, 50% entrega)',
      buyerConfirmed: true,
      providerConfirmed: true
    },
    messages: [
      {
        id: 'm1',
        senderId: 'system',
        senderType: 'system',
        text: 'Trato Directo Confirmado por ambas partes.',
        timestamp: 'Hace 2 días'
      },
      {
        id: 'm2',
        senderId: 'prov-3',
        senderType: 'provider',
        text: 'El camión ya está en ruta, estimado de llegada mañana a primera hora.',
        timestamp: 'Hace 1 hora'
      }
    ]
  }
];

interface NegotiationsProps {
  onChatActiveChange?: (isActive: boolean) => void;
}

export default function Negotiations({ onChatActiveChange }: NegotiationsProps) {
  const [chats, setChats] = useState<ChatSession[]>(MOCK_CHATS);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterValue, setFilterValue] = useState('Todas las solicitudes');
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Notify parent about active chat state
  useEffect(() => {
    onChatActiveChange?.(!!activeChatId);
  }, [activeChatId, onChatActiveChange]);

  const filterOptions = [
    'Todas las solicitudes',
    'Req-001 Aceite Vegetal',
    'Req-002 Harina de Trigo',
    'Req-003 Azúcar Refinada'
  ];

  const activeChat = chats.find(c => c.id === activeChatId);

  // Check screen size for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChat?.messages]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeChatId) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'buyer',
      senderType: 'buyer',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(prevChats => prevChats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: inputText
        };
      }
      return chat;
    }));

    setInputText('');
  };

  const handleAction = (action: string, payload?: any) => {
    if (!activeChatId) return;

    setChats(prevChats => prevChats.map(chat => {
      if (chat.id !== activeChatId) return chat;

      let newStage = chat.stage;
      let newPath = chat.path;
      let systemMessage = '';
      let newDealTerms = chat.dealTerms;

      switch (action) {
        case 'REQUEST_FORMAL_QUOTE':
          newStage = 'COTIZACION_FORMAL_SOLICITADA';
          newPath = 'A';
          systemMessage = 'El comprador ha solicitado una Cotización Formal.';
          break;
        case 'DIRECT_DEAL':
          newStage = 'CONFIRMACION_TRATO_DIRECTO';
          newPath = 'B';
          systemMessage = 'El comprador propone cerrar trato directo. Esperando confirmación.';
          newDealTerms = {
            product: chat.rfqTitle,
            quantity: 'Por definir', // In a real app, this would come from a form
            pricePerUnit: 0,
            total: 0,
            deliveryDate: 'Por definir',
            paymentMethod: 'Por definir',
            buyerConfirmed: true,
            providerConfirmed: false
          };
          break;
        case 'APPROVE_QUOTE':
          newStage = 'TRATO_CERRADO_PREPARANDO';
          systemMessage = 'El comprador ha aprobado la cotización formal. Trato cerrado.';
          break;
        case 'REQUEST_ADJUSTMENT':
          newStage = 'EN_NEGOCIACION';
          systemMessage = 'El comprador ha solicitado un ajuste a la cotización.';
          break;
        case 'CONFIRM_RECEIPT':
          newStage = 'RECEPCION_CONFIRMADA';
          systemMessage = 'El comprador ha confirmado la recepción. Negociación completada.';
          break;
        // Provider actions (simulated for demo purposes)
        case 'PROVIDER_CONFIRM_DEAL':
           newStage = 'TRATO_CERRADO_PREPARANDO';
           systemMessage = 'El proveedor ha confirmado los términos del trato directo. Trato cerrado.';
           if(newDealTerms) newDealTerms.providerConfirmed = true;
           break;
        case 'PROVIDER_DISPATCH':
            newStage = 'EN_RUTA';
            systemMessage = 'El proveedor ha marcado el pedido como "En Ruta".';
            break;
      }

      const updatedMessages = [...chat.messages];
      if (systemMessage) {
        updatedMessages.push({
          id: `sys-${Date.now()}`,
          senderId: 'system',
          senderType: 'system',
          text: systemMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      }

      return {
        ...chat,
        stage: newStage,
        path: newPath,
        messages: updatedMessages,
        dealTerms: newDealTerms
      };
    }));
  };

  const renderProgressBar = (chat: ChatSession) => {
    const pathAStages = ['CONTACTO_INICIAL', 'EN_NEGOCIACION', 'COTIZACION_FORMAL_SOLICITADA', 'COTIZACION_FORMAL_RECIBIDA', 'TRATO_CERRADO_PREPARANDO', 'EN_RUTA', 'RECEPCION_CONFIRMADA'];
    const pathBStages = ['CONTACTO_INICIAL', 'EN_NEGOCIACION', 'CONFIRMACION_TRATO_DIRECTO', 'TRATO_CERRADO_PREPARANDO', 'EN_RUTA', 'RECEPCION_CONFIRMADA'];
    
    const stages = chat.path === 'B' ? pathBStages : pathAStages;
    const currentIndex = stages.indexOf(chat.stage);

    return (
      <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100 flex items-center justify-between overflow-x-auto">
        {stages.map((stage, index) => {
          const isCompleted = index < currentIndex || chat.stage === 'RECEPCION_CONFIRMADA';
          const isCurrent = index === currentIndex && chat.stage !== 'RECEPCION_CONFIRMADA';
          
          let label = '';
          switch(stage) {
            case 'CONTACTO_INICIAL': label = 'Contacto'; break;
            case 'EN_NEGOCIACION': label = 'Negociación'; break;
            case 'COTIZACION_FORMAL_SOLICITADA': label = 'Cotización'; break;
            case 'COTIZACION_FORMAL_RECIBIDA': label = 'Revisión'; break;
            case 'CONFIRMACION_TRATO_DIRECTO': label = 'Confirmar Trato'; break;
            case 'TRATO_CERRADO_PREPARANDO': label = 'Preparando'; break;
            case 'EN_RUTA': label = 'En Ruta'; break;
            case 'RECEPCION_CONFIRMADA': label = 'Entregado'; break;
          }

          return (
            <div key={stage} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  isCompleted ? 'bg-green-500 text-white' : 
                  isCurrent ? 'bg-blue-500 text-white ring-2 ring-blue-200' : 
                  'bg-slate-200 text-slate-400'
                }`}>
                  {isCompleted ? <Check size={12} /> : (index + 1)}
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider ${
                  isCompleted || isCurrent ? 'text-dark-contrast' : 'text-slate-400'
                }`}>{label}</span>
              </div>
              {index < stages.length - 1 && (
                <div className={`w-8 h-0.5 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-slate-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderChatActions = (chat: ChatSession) => {
    switch (chat.stage) {
      case 'EN_NEGOCIACION':
        return (
          <div className="bg-white p-4 border-t border-slate-100 flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => handleAction('REQUEST_FORMAL_QUOTE')}
              className="w-full md:flex-1 h-12 md:h-auto bg-slate-50 hover:bg-slate-100 text-dark-contrast font-bold rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2 border border-slate-200"
            >
              <FileText size={18} />
              <span>Solicitar Cotización Formal</span>
            </button>
            <button 
              onClick={() => handleAction('DIRECT_DEAL')}
              className="w-full md:flex-1 h-12 md:h-auto bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
            >
              <Handshake size={18} />
              <span>Cerrar Trato Directo</span>
            </button>
          </div>
        );
      case 'COTIZACION_FORMAL_SOLICITADA':
        return (
          <div className="bg-orange-50 p-4 border-t border-orange-100 flex items-center justify-center gap-2 text-orange-700">
            <Clock size={18} />
            <span className="font-bold text-sm">Esperando que el proveedor adjunte la cotización formal...</span>
          </div>
        );
      case 'CONFIRMACION_TRATO_DIRECTO':
        return (
          <div className="bg-white p-4 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-4">
              <h4 className="font-bold text-dark-contrast mb-3 flex items-center gap-2">
                <Handshake size={18} className="text-primary" />
                Confirmar términos del trato
              </h4>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-text-secondary">Producto:</span> <span className="font-semibold">{chat.dealTerms?.product}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Cantidad:</span> <span className="font-semibold">{chat.dealTerms?.quantity}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Precio Unitario:</span> <span className="font-semibold">${chat.dealTerms?.pricePerUnit}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Total:</span> <span className="font-semibold">${chat.dealTerms?.total}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Entrega:</span> <span className="font-semibold">{chat.dealTerms?.deliveryDate}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Pago:</span> <span className="font-semibold">{chat.dealTerms?.paymentMethod}</span></div>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-text-secondary">Comprador:</span>
                  {chat.dealTerms?.buyerConfirmed ? <span className="text-green-600 flex items-center gap-1 text-xs font-bold"><CheckCircle2 size={14}/> Confirmado</span> : <span className="text-orange-500 text-xs font-bold">Pendiente</span>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-text-secondary">Proveedor:</span>
                  {chat.dealTerms?.providerConfirmed ? <span className="text-green-600 flex items-center gap-1 text-xs font-bold"><CheckCircle2 size={14}/> Confirmado</span> : <span className="text-orange-500 text-xs font-bold">⏳ Pendiente</span>}
                </div>
              </div>
            </div>
            {/* Demo button to simulate provider confirming */}
            {!chat.dealTerms?.providerConfirmed && (
               <button onClick={() => handleAction('PROVIDER_CONFIRM_DEAL')} className="w-full py-2 bg-slate-200 text-slate-600 text-xs font-bold rounded-lg mt-2">
                 [Demo] Simular confirmación del proveedor
               </button>
            )}
          </div>
        );
      case 'COTIZACION_FORMAL_RECIBIDA':
        return (
          <div className="bg-white p-4 border-t border-slate-100 flex gap-4">
            <button 
              onClick={() => handleAction('REQUEST_ADJUSTMENT')}
              className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-dark-contrast font-bold rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2 border border-slate-200"
            >
              <AlertCircle size={18} />
              <span>Solicitar Ajuste</span>
            </button>
            <button 
              onClick={() => handleAction('APPROVE_QUOTE')}
              className="flex-1 py-3 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} />
              <span>Aprobar Cotización</span>
            </button>
          </div>
        );
      case 'TRATO_CERRADO_PREPARANDO':
        return (
          <div className="bg-blue-50 p-4 border-t border-blue-100 flex flex-col items-center justify-center gap-2 text-blue-700">
            <div className="flex items-center gap-2">
              <Package size={18} />
              <span className="font-bold text-sm">Trato Cerrado. El proveedor está preparando el pedido.</span>
            </div>
             {/* Demo button to simulate provider dispatching */}
             <button onClick={() => handleAction('PROVIDER_DISPATCH')} className="px-4 py-2 bg-blue-200 text-blue-800 text-xs font-bold rounded-lg mt-2 hover:bg-blue-300">
                 [Demo] Simular despacho del proveedor
               </button>
          </div>
        );
      case 'EN_RUTA':
        return (
          <div className="bg-white p-4 border-t border-slate-100">
            <button 
              onClick={() => handleAction('CONFIRM_RECEIPT')}
              className="w-full py-4 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-colors duration-300 ease-in-out flex items-center justify-center gap-2 shadow-[0_20px_50px_rgba(1,45,97,0.08)] shadow-primary/20"
            >
              <CheckCircle2 size={20} />
              <span>Confirmar Recepción del Pedido</span>
            </button>
          </div>
        );
      case 'RECEPCION_CONFIRMADA':
        return (
          <div className="bg-green-50 p-4 border-t border-green-100 flex items-center justify-center gap-2 text-green-700">
            <CheckCircle2 size={18} />
            <span className="font-bold text-sm">Negociación Completada Exitosamente</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`${activeChatId && isMobileView ? 'fixed inset-0 z-[100] h-[100dvh] bg-white' : 'h-full'} flex bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)]`}>
      
      {/* Sidebar (Chat List) */}
      <div className={`w-full md:w-[350px] lg:w-[400px] flex-shrink-0 border-r border-slate-100 flex flex-col ${isMobileView && activeChatId ? 'hidden' : 'flex'}`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-100 space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="relative">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out w-full justify-between"
              >
                <span>{filterValue}</span>
                <ChevronDown size={16} className={`text-slate-400 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <AnimatePresence>
              {isFilterOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsFilterOpen(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-[0_25px_60px_rgba(1,45,97,0.1)] z-20 py-2 max-h-60 overflow-y-auto"
                  >
                    {filterOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setFilterValue(option);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm font-semibold hover:bg-slate-50 transition-colors duration-300 ease-in-out flex items-center justify-between ${filterValue === option ? 'text-primary bg-primary/5' : 'text-dark-contrast'}`}
                      >
                        {option}
                        {filterValue === option && <Check size={16} />}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <button
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`w-full text-left p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors duration-300 ease-in-out flex gap-4 ${activeChatId === chat.id ? 'bg-slate-50' : ''}`}
            >
              <div className="relative shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${chat.isVerified ? 'bg-primary text-dark-contrast' : 'bg-slate-200 text-slate-600'}`}>
                  {chat.providerInitials}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <h4 className="font-bold text-[#111111] truncate pr-2">{chat.providerName}</h4>
                </div>
                
                {/* RFQ Tag */}
                <div className="flex items-center gap-1 mb-1">
                  <FileText size={12} className="text-blue-500" />
                  <span className="text-[11px] text-blue-600 font-semibold truncate">
                    {chat.rfqTitle}
                  </span>
                </div>

                <p className={`text-xs truncate ${chat.unreadCount > 0 ? 'font-bold text-dark-contrast' : 'text-slate-400'}`}>
                  {chat.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col bg-slate-50/50 ${isMobileView && !activeChatId ? 'hidden' : 'flex'}`}>
        {activeChat ? (
          <>
            {/* Chat Header - Sticky and Clean */}
            <div className="sticky top-0 z-30 h-[72px] px-4 md:px-6 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                {isMobileView && (
                  <button 
                    onClick={() => setActiveChatId(null)}
                    className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors duration-300 ease-in-out"
                  >
                    <ChevronLeft size={24} className="text-slate-600" />
                  </button>
                )}
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-dark-contrast shrink-0">
                    {activeChat.providerInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-dark-contrast truncate">{activeChat.providerName}</h3>
                      <ShieldCheck size={16} className="text-[#D2FC31] shrink-0" />
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <Star size={12} fill="currentColor" />
                        <span className="font-bold text-dark-contrast">5.0</span>
                        <span className="text-slate-400">(3)</span>
                      </div>
                      <button className="text-blue-600 font-semibold hover:underline">ver perfil</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center relative">
                <button 
                  onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                  className="w-10 h-10 -mr-2 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors duration-300 ease-in-out"
                >
                  <MoreVertical size={20} className="text-slate-600" />
                </button>

                <AnimatePresence>
                  {isMoreMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsMoreMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-[0_25px_60px_rgba(1,45,97,0.1)] border border-slate-100 overflow-hidden z-50"
                      >
                        <button 
                          onClick={() => {
                            setIsDetailModalOpen(true);
                            setIsMoreMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors duration-300 ease-in-out border-b border-slate-50"
                        >
                          <Info size={18} className="text-slate-500" />
                          Detalle de la negociación
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors duration-300 ease-in-out border-b border-slate-50">
                          <BellOff size={18} className="text-slate-500" />
                          Silenciar conversación
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-slate-50 transition-colors duration-300 ease-in-out">
                          <Flag size={18} className="text-red-500" />
                          Reportar negociación
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Negotiation Status Bar */}
            <div className="bg-[#FFFBEB] px-4 py-2 flex items-center gap-2 border-b border-amber-100 shrink-0">
              <Clock size={16} className="text-amber-500 shrink-0" />
              <span className="text-xs font-semibold text-amber-800">
                Esperando que {activeChat.providerName} revise la cotización
              </span>
            </div>

            {/* Messages Tray */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-[#F8FAFC]">
              <div className="flex justify-center">
                <span className="bg-slate-200/50 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={10} />
                  5 de abril
                </span>
              </div>

              {activeChat.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.senderType === 'system' ? 'justify-center' : msg.senderType === 'buyer' ? 'justify-end' : 'justify-start'}`}>
                  
                  {msg.senderType === 'system' ? (
                    <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-[0_10px_30px_rgba(1,45,97,0.04)] max-w-[85%] flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                        <AlertCircle size={16} className="text-orange-500" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          <span className="font-bold text-dark-contrast">🔔</span> {msg.text}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 break-words relative ${
                      msg.senderType === 'buyer' 
                        ? 'bg-[#111111] text-white rounded-tr-sm shadow-[0_10px_40px_rgba(1,45,97,0.06)]' 
                        : 'bg-white border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] text-dark-contrast rounded-tl-sm'
                    }`}>
                      {msg.attachment ? (
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                              <FileText size={20} className="text-[#D2FC31]" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold truncate">Cotización_Formal.pdf</p>
                              <button className="text-[#D2FC31] font-bold text-xs hover:underline flex items-center gap-1">
                                <Download size={14} />
                                Descargar archivo
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-white/80 bg-white/5 p-2 rounded-lg">
                            <Paperclip size={12} />
                            <span>Documento oficial de la negociación</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      )}
                      
                      <div className={`flex items-center gap-1.5 mt-2 ${msg.senderType === 'buyer' ? 'justify-end' : 'justify-start'}`}>
                        <span className={`text-[10px] ${msg.senderType === 'buyer' ? 'text-white/60' : 'text-slate-400'}`}>
                          {msg.timestamp}
                        </span>
                        {msg.senderType === 'buyer' && <Check size={12} className="text-[#D2FC31]" />}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Status Bar Above Input */}
            <div className="bg-slate-100/80 px-6 py-2 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-600 text-[11px] font-medium shrink-0">
              <span>🏆 El comprador está revisando la cotización</span>
            </div>

            {/* Input Area */}
            <div className="sticky bottom-0 p-4 bg-white border-t border-slate-100 shrink-0 pb-safe">
              <div className="flex items-center gap-3 max-w-5xl mx-auto">
                <button className="p-2.5 text-slate-400 hover:text-dark-contrast hover:bg-slate-100 rounded-full transition-all duration-300 ease-in-out shrink-0">
                  <Paperclip size={22} />
                </button>
                <div className="flex-1 relative">
                  <input 
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                    placeholder="Escribe un mensaje..."
                    className="w-full py-3 px-6 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
                  />
                </div>
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="w-12 h-12 bg-[#D2FC31] text-[#111111] rounded-full flex items-center justify-center hover:opacity-90 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_20px_50px_rgba(1,45,97,0.08)] shrink-0"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Handshake size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark-contrast mb-2">Tus Negociaciones</h3>
            <p className="text-sm max-w-sm">Selecciona una conversación de la lista para continuar negociando o cerrar un trato.</p>
          </div>
        )}
      </div>
      {/* Negotiation Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && activeChat && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDetailModalOpen(false)}
              className="fixed inset-0 bg-[#111111]/20 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:bottom-auto md:max-w-lg w-full bg-white rounded-t-3xl md:rounded-3xl z-[70] flex flex-col max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
                <h3 className="text-xl font-bold text-dark-contrast">Detalle de la Negociación</h3>
                <button 
                  onClick={() => setIsDetailModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors duration-300 ease-in-out"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                {/* Detail Table */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Detalle</h4>
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Producto</span>
                      <span className="font-bold text-dark-contrast">{activeChat.rfqTitle}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Cantidad</span>
                      <span className="font-bold text-dark-contrast">200 uds</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Precio cotizado</span>
                      <span className="font-bold text-dark-contrast">$45</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Entrega</span>
                      <span className="font-bold text-dark-contrast">3-5 días hábiles</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Inicio</span>
                      <span className="font-bold text-dark-contrast">1 abr 2026</span>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-sm">
                      <span className="text-slate-500">Etapa actual</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <span className="font-bold text-dark-contrast">Cotización en revisión</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center">El comprador está revisando la cotización formal</p>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Progreso del trato (Camino A)</h4>
                  <div className="space-y-0 pl-2">
                    {[
                      { label: 'Contacto', completed: true },
                      { label: 'Negociación', completed: true },
                      { label: 'Cotización', completed: true },
                      { label: 'Revisión', current: true },
                      { label: 'Preparando' },
                      { label: 'En Ruta' },
                      { label: 'Entregado' }
                    ].map((step, idx, arr) => (
                      <div key={idx} className="flex items-start gap-4 relative pb-6 last:pb-0">
                        {idx < arr.length - 1 && (
                          <div className={`absolute left-[11px] top-6 w-0.5 h-full ${step.completed ? 'bg-primary' : 'bg-slate-100'}`} />
                        )}
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${
                          step.completed ? 'bg-primary text-dark-contrast' : 
                          step.current ? 'bg-white border-2 border-primary text-primary' : 
                          'bg-white border-2 border-slate-100 text-slate-200'
                        }`}>
                          {step.completed ? <Check size={14} strokeWidth={3} /> : 
                           step.current ? <div className="w-2 h-2 rounded-full bg-primary" /> : null}
                        </div>
                        <span className={`text-sm font-bold ${step.completed || step.current ? 'text-dark-contrast' : 'text-slate-300'}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attachments */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Documentos Adjuntos</h4>
                  <div className="bg-blue-50/50 p-3 rounded-xl flex items-center gap-3 border border-blue-100">
                    <Paperclip size={16} className="text-blue-500" />
                    <span className="text-sm font-semibold text-blue-600">Archivo adjunto — 5 abr 04:11</span>
                  </div>
                </div>

                {/* History */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Historial de Etapas</h4>
                  <div className="space-y-3">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-600 leading-relaxed">
                          El acuerdo ha sido confirmado por ambas partes. Los datos de contacto han sido liberados.
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-2">1 abr 03:49</span>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded bg-blue-500 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={10} className="text-white" />
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          El proveedor ajustó la cantidad disponible: <span className="font-bold text-dark-contrast">*50 unidades*</span> a $30. El chat está abierto para continuar.
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-2">5 abr 04:09</span>
                    </div>
                  </div>
                </div>

                {/* Report Button */}
                <button className="w-full py-4 flex items-center justify-center gap-2 text-red-500 font-bold text-sm hover:bg-red-50 rounded-2xl transition-colors duration-300 ease-in-out">
                  <Flag size={18} />
                  Reportar esta negociación
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
