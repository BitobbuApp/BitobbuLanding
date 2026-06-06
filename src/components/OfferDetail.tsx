import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Star, X, MessageSquare, Check, ShieldCheck, MapPin, Building2, Calendar, ChevronRight, Image as ImageIcon, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RequestItem, DetailedOffer } from '../types';
import ReviewsModal from './ReviewsModal';

interface OfferDetailProps {
  request: RequestItem;
  offer: DetailedOffer;
  onBack: () => void;
  onNegotiate: () => void;
}

const REJECT_REASONS = [
  { id: '', label: 'Selecciona un motivo...' },
  { id: 'price', label: '💸 El precio es muy alto' },
  { id: 'time', label: '⏳ El tiempo de entrega es muy largo' },
  { id: 'payment', label: '💳 Condiciones de pago desfavorables' },
  { id: 'specs', label: '📦 Las especificaciones no coinciden' },
  { id: 'warranty', label: '🛡️ No ofrece la garantía esperada' },
  { id: 'other_offer', label: '🤝 Elegí otra oferta' },
  { id: 'not_needed', label: '❌ Ya no requiero el producto' },
  { id: 'other', label: '➕ Otro motivo' },
];

const ReviewItem = (props: any) => {
  const { review } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = review.comment.length > 150;

  return (
    <div className="bg-slate-50 p-5 rounded-2xl space-y-3">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-bold text-dark-contrast">{review.user}</p>
          <p className="text-[10px] text-text-secondary mt-0.5">{review.date}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={i < Math.floor(review.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} 
            />
          ))}
        </div>
      </div>
      <div>
        <p className={`text-sm text-text-primary leading-relaxed ${!isExpanded ? 'line-clamp-3' : ''}`}>
          "{review.comment}"
        </p>
        {shouldTruncate && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-bold text-primary mt-1 hover:underline"
          >
            {isExpanded ? 'Leer menos' : 'Leer más'}
          </button>
        )}
      </div>
      
      {/* Detailed Criteria */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-200/60 mt-2">
        <div className="flex items-center gap-1.5">
          <p className="text-[10px] font-bold text-text-secondary uppercase">Entrega</p>
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-dark-contrast">{review.details.entrega}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <p className="text-[10px] font-bold text-text-secondary uppercase">Calidad</p>
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-dark-contrast">{review.details.calidad}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <p className="text-[10px] font-bold text-text-secondary uppercase">Precio</p>
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-dark-contrast">{review.details.precio}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <p className="text-[10px] font-bold text-text-secondary uppercase">Comunicación</p>
          <div className="flex items-center gap-0.5">
            <Star size={10} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-dark-contrast">{review.details.comunicacion}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OfferDetail({ request, offer, onBack, onNegotiate }: OfferDetailProps) {
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectComment, setRejectComment] = useState('');
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);

  const detailedRatings = [
    { label: 'Cumplimiento de entrega', value: 4.8 },
    { label: 'Calidad del producto', value: 4.9 },
    { label: 'Precio y condiciones', value: 4.5 },
    { label: 'Comunicación', value: 5.0 },
  ];
  const calculatedRating = (detailedRatings.reduce((acc, curr) => acc + curr.value, 0) / detailedRatings.length).toFixed(1);

  const profile = offer.providerProfile || {
    name: offer.provider,
    isVerified: true,
    rating: parseFloat(calculatedRating),
    reviewsCount: 124,
    badges: ['1 transacciones', 'Activo desde 2017', 'Primera vez negociando'],
    sector: 'Construcción e Inmuebles',
    location: 'Miranda, Venezuela',
    bio: 'Distribuidor autorizado con más de 10 años en el mercado venezolano, especializados en soluciones tecnológicas y ferretería industrial.',
    initials: offer.providerInitials
  };

  const handleRejectSubmit = () => {
    // Here you would typically send the rejection data to the backend
    console.log('Rejection submitted:', { reason: rejectReason, comment: rejectComment });
    setIsRejectModalOpen(false);
    onBack(); // Go back to the list after rejecting
  };

  const mockReviews = [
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
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Navigation Header */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-text-secondary hover:text-dark-contrast transition-colors duration-300 ease-in-out font-bold text-sm"
      >
        <ArrowLeft size={18} />
        <span>Detalle de Oferta</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: The Proposal & Reviews */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-10">
            {/* Price Header */}
            <div>
              <div className="flex items-center gap-2 text-xs mb-4">
                <span className="text-text-secondary font-medium">Solicitud Relacionada:</span>
                <button className="text-blue-600 font-bold hover:underline">{request.product}</button>
              </div>
              <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Precio Total de la Propuesta</p>
              <h2 className="text-5xl font-bold text-dark-contrast">${offer.totalPrice.toLocaleString()}</h2>
            </div>

            {/* Conditions Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Precio Unitario</p>
                <p className="text-lg font-bold text-dark-contrast">${offer.pricePerUnit}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Cantidad</p>
                <p className="text-lg font-bold text-dark-contrast">{request.quantity}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Tiempo de Entrega</p>
                <p className="text-lg font-bold text-dark-contrast">{offer.deliveryTime}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Condiciones de Pago</p>
                <p className="text-lg font-bold text-dark-contrast">{offer.paymentTerms}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Logística de Envío</p>
                <p className="text-lg font-bold text-dark-contrast">{offer.logistics || 'Incluido'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Garantía</p>
                <p className="text-lg font-bold text-dark-contrast">{offer.warranty || '1 año'}</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4 pt-4 border-t border-slate-50">
              <h4 className="text-sm font-bold text-dark-contrast">Descripción / Notas del Proveedor</h4>
              <p className="text-sm text-text-primary leading-relaxed bg-slate-50 p-6 rounded-2xl">
                {offer.notes}
              </p>
            </div>

            {/* Archivos Adjuntos */}
            <div className="space-y-4 pt-4 border-t border-slate-50">
              <h4 className="text-sm font-bold text-dark-contrast">Imágenes de Referencia</h4>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-32 h-32 bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-400 shrink-0 border border-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/offer${i}/200/200`} alt={`Referencia ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-6">
              <button 
                onClick={() => setIsRejectModalOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-slate-50 hover:bg-red-50 hover:text-red-600 text-text-secondary font-bold rounded-2xl transition-all duration-300 ease-in-out"
              >
                <X size={20} />
                <span>Rechazar Oferta</span>
              </button>
              <button 
                onClick={onNegotiate}
                className="flex-[2] flex items-center justify-center gap-2 py-4 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-2xl transition-all duration-300 ease-in-out shadow-[0_20px_50px_rgba(1,45,97,0.08)] shadow-primary/20"
              >
                <MessageSquare size={20} />
                <span>Ir a Negociación</span>
              </button>
            </div>
          </div>

          {/* Last Reviews (Moved to Left Column and made more compact) */}
          <div id="reviews-section" className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-dark-contrast">Últimas Reseñas del Proveedor</h4>
              <button 
                onClick={() => setIsReviewsModalOpen(true)}
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                Ver todas <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { user: 'Constructora Alfa', date: '03 Abr 2026', rating: 5, comment: 'Excelente servicio, entrega puntual y material de primera calidad.', details: { entrega: 5, calidad: 5, precio: 4.5, comunicacion: 5 } },
                { user: 'Ferretería Central', date: '28 Mar 2026', rating: 4, comment: 'Buen precio, aunque la comunicación podría mejorar un poco.', details: { entrega: 4, calidad: 4.5, precio: 5, comunicacion: 3 } },
                { user: 'Inversiones XYZ', date: '15 Mar 2026', rating: 5, comment: 'Todo perfecto, muy recomendados para compras al mayor.', details: { entrega: 5, calidad: 5, precio: 5, comunicacion: 5 } },
                { user: 'Constructora Beta', date: '02 Mar 2026', rating: 4.5, comment: 'Materiales de buena calidad, la entrega se retrasó un día pero avisaron a tiempo.', details: { entrega: 4, calidad: 5, precio: 4.5, comunicacion: 4.5 } },
                { user: 'Servicios Generales', date: '20 Feb 2026', rating: 5, comment: 'Excelente atención y precios competitivos.', details: { entrega: 5, calidad: 5, precio: 5, comunicacion: 5 } },
              ].map((review, idx) => (
                <ReviewItem key={idx} review={review} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Provider Confidence */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center text-dark-contrast font-bold text-3xl mb-6 shadow-[0_25px_60px_rgba(1,45,97,0.1)] shadow-primary/10">
                {profile.initials}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-dark-contrast">{profile.name}</h3>
                {profile.isVerified && <ShieldCheck size={20} className="text-blue-500" />}
              </div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={i < Math.floor(profile.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} 
                  />
                ))}
                <span className="text-xs font-bold text-dark-contrast ml-2">{profile.rating}</span>
              </div>
              <button 
                onClick={() => setIsReviewsModalOpen(true)}
                className="text-[10px] font-bold text-text-secondary hover:text-primary uppercase tracking-widest mb-4 transition-colors duration-300 ease-in-out"
              >
                {profile.reviewsCount} {profile.reviewsCount === 1 ? 'reseña' : 'reseñas'}
              </button>
              
              <button className="text-sm font-bold text-blue-600 hover:underline block">
                Ver perfil
              </button>
            </div>

            {/* Detailed Ratings */}
            <div className="space-y-4 pt-6 border-t border-slate-50">
              <h4 className="text-xs font-bold text-dark-contrast uppercase tracking-wider">Calificación Detallada</h4>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-3">
                {detailedRatings.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-text-secondary">{item.label}</span>
                      <span className="text-dark-contrast">{item.value}</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#28A745] h-full" 
                        style={{ width: `${(item.value / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Behavior Badges */}
            <div className="flex flex-wrap gap-2 justify-center">
              {profile.badges.map((badge, idx) => (
                <span key={idx} className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1.5 rounded-lg">
                  {badge}
                </span>
              ))}
            </div>

            {/* Operational Data */}
            <div className="space-y-4 pt-6 border-t border-slate-50">
              <div className="flex items-start gap-3">
                <Building2 size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Sector Comercial</p>
                  <p className="text-sm font-semibold text-dark-contrast">{profile.sector}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Ubicación</p>
                  <p className="text-sm font-semibold text-dark-contrast">{profile.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Biografía</p>
                  <p className="text-xs text-text-secondary leading-relaxed">{profile.bio}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      <AnimatePresence>
        {isRejectModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/20 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-md w-full shadow-[0_30px_80px_rgba(1,45,97,0.12)] relative"
            >
              <button 
                onClick={() => setIsRejectModalOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-dark-contrast transition-colors duration-300 ease-in-out"
              >
                <X size={24} />
              </button>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-dark-contrast mb-2">¿Por qué rechazas esta oferta?</h3>
                  <p className="text-sm text-text-secondary">Tu respuesta es confidencial y nos ayuda a mejorar las opciones de los proveedores.</p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <select
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full appearance-none bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-dark-contrast focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer"
                    >
                      {REJECT_REASONS.map((reason) => (
                        <option key={reason.id} value={reason.id} disabled={reason.id === ''}>
                          {reason.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-2"
                  >
                    <textarea
                      placeholder="Cuéntanos más sobre el motivo (opcional)"
                      value={rejectComment}
                      onChange={(e) => setRejectComment(e.target.value)}
                      className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none h-24"
                    />
                  </motion.div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={() => setIsRejectModalOpen(false)}
                    className="flex-1 py-3 font-bold text-text-secondary hover:bg-slate-50 rounded-xl transition-colors duration-300 ease-in-out"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleRejectSubmit}
                    disabled={!rejectReason}
                    className="flex-1 py-3 bg-dark-contrast text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Enviar y Rechazar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ReviewsModal 
        isOpen={isReviewsModalOpen}
        onClose={() => setIsReviewsModalOpen(false)}
        providerName={profile.name}
        reviews={mockReviews}
      />
    </div>
  );
}
