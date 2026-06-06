import { X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Review {
  id: string;
  author: string;
  date: string;
  comment: string;
  ratings: {
    entrega: number;
    calidad: number;
    precio: number;
    comunicacion: number;
  };
  overall: number;
}

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  providerName: string;
  reviews: Review[];
}

export default function ReviewsModal({ isOpen, onClose, providerName, reviews }: ReviewsModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-[#111111]/20 backdrop-blur-md z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white  w-full max-w-2xl rounded-3xl shadow-[0_30px_80px_rgba(1,45,97,0.12)] overflow-hidden flex flex-col max-h-[85vh]"
        >
          <div className="p-6 border-b border-slate-100  flex justify-between items-center shrink-0">
            <div>
              <h2 className="text-xl font-bold text-dark-contrast dark:text-white">Reseñas de Clientes</h2>
              <p className="text-sm text-text-secondary dark:text-slate-400">{providerName}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors duration-300 ease-in-out"
            >
              <X size={20} className="text-slate-500 dark:text-slate-400" />
            </button>
          </div>
          
          <div className="p-6 overflow-y-auto space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-slate-100 dark:border-slate-700 pb-6 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-dark-contrast dark:text-white">{review.author}</h4>
                    <span className="text-xs text-slate-400">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-lg">
                    <Star size={14} className="fill-amber-500 text-amber-500" />
                    <span className="font-bold text-amber-600 dark:text-amber-500 text-sm">{review.overall}</span>
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">"{review.comment}"</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Entrega</span>
                    <div className="flex items-center gap-1 text-sm font-medium text-dark-contrast dark:text-white">
                      <Star size={12} className="fill-amber-500 text-amber-500" /> {review.ratings.entrega}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Calidad</span>
                    <div className="flex items-center gap-1 text-sm font-medium text-dark-contrast dark:text-white">
                      <Star size={12} className="fill-amber-500 text-amber-500" /> {review.ratings.calidad}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Precio</span>
                    <div className="flex items-center gap-1 text-sm font-medium text-dark-contrast dark:text-white">
                      <Star size={12} className="fill-amber-500 text-amber-500" /> {review.ratings.precio}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Comunicación</span>
                    <div className="flex items-center gap-1 text-sm font-medium text-dark-contrast dark:text-white">
                      <Star size={12} className="fill-amber-500 text-amber-500" /> {review.ratings.comunicacion}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
