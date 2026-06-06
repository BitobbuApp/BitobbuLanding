import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, Smile, MoreVertical, ShieldCheck, Star } from 'lucide-react';
import { RequestItem, DetailedOffer } from '../types';

interface NegotiationProps {
  request: RequestItem;
  offer: DetailedOffer;
  onBack: () => void;
}

export default function Negotiation({ request, offer, onBack }: NegotiationProps) {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([
    { id: 1, sender: 'system', text: 'Chat de negociación iniciado. Los términos discutidos aquí son vinculantes una vez aceptados.', time: '10:00 AM' },
    { id: 2, sender: 'provider', text: 'Buen día. Estamos a su disposición para ajustar cualquier detalle de la propuesta. ¿Tiene alguna duda sobre los tiempos de entrega?', time: '10:05 AM' }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setChat([...chat, { id: Date.now(), sender: 'user', text: message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-180px)] flex flex-col">
      {/* Header */}
      <div className="bg-white p-6 rounded-t-[32px] border border-slate-100 flex items-center justify-between shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full transition-colors duration-300 ease-in-out">
            <ArrowLeft size={20} className="text-text-secondary" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-dark-contrast">
              {offer.providerInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-dark-contrast">{offer.provider}</h3>
                <ShieldCheck size={16} className="text-blue-500" />
              </div>
              <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Negociando: {request.product}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Presupuesto Actual</p>
            <p className="text-lg font-bold text-dark-contrast">${offer.totalPrice.toLocaleString()}</p>
          </div>
          <button className="p-2 hover:bg-slate-50 rounded-full transition-colors duration-300 ease-in-out">
            <MoreVertical size={20} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-slate-50/50 p-8 overflow-y-auto space-y-6">
        {chat.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : 'justify-start'}`}
          >
            {msg.sender === 'system' ? (
              <div className="bg-slate-200/50 px-4 py-1.5 rounded-full text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                {msg.text}
              </div>
            ) : (
              <div className={`max-w-[70%] space-y-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-dark-contrast text-white rounded-tr-none' 
                    : 'bg-white text-text-primary border border-slate-100 rounded-tl-none shadow-[0_10px_30px_rgba(1,45,97,0.04)]'
                }`}>
                  {msg.text}
                </div>
                <p className="text-[10px] font-medium text-text-secondary px-1">{msg.time}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white p-6 rounded-b-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
        <form onSubmit={handleSend} className="flex items-center gap-4">
          <button type="button" className="p-2 text-text-secondary hover:text-dark-contrast transition-colors duration-300 ease-in-out">
            <Paperclip size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Escribe tu mensaje o contrapropuesta..." 
              className="w-full pl-6 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 ease-in-out"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-dark-contrast transition-colors duration-300 ease-in-out">
              <Smile size={20} />
            </button>
          </div>
          <button 
            type="submit"
            className="w-14 h-14 bg-primary hover:opacity-90 text-dark-contrast rounded-2xl flex items-center justify-center transition-all duration-300 ease-in-out shadow-[0_20px_50px_rgba(1,45,97,0.08)] shadow-primary/20"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
