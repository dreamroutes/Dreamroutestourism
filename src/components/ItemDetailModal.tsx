import { motion, AnimatePresence } from 'motion/react';
import { X, Plane, Clock, ArrowRight, MapPin } from 'lucide-react';
import { useData } from '../contexts/DataContext';

function DirhamIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 5h5.5a6.5 7 0 0 1 0 14H7Z" />
      <line x1="4" y1="10" x2="14" y2="10" />
      <line x1="4" y1="14" x2="14" y2="14" />
    </svg>
  );
}

interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  onBookClick: () => void;
}

export function ItemDetailModal({ isOpen, onClose, item, onBookClick }: ItemDetailModalProps) {
  const { data } = useData();
  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          />
          
            <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-surface border border-text/15 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row text-text"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Image Column */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img 
                src={item.image} 
                alt={item.title || item.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-primary/60 to-transparent" />
            </div>

            {/* Content Column */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto custom-scrollbar">
              <div className="flex items-center gap-2 text-accent mb-4">
                <Plane size={16} className="-rotate-45" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  {item.departureType ? `${item.departureType} Departure` : "Premium Experience"}
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-text">{item.title || item.name}</h2>
              
              {(item.country || item.location) && (
                <div className="flex items-center gap-2 mb-6 opacity-70">
                  <MapPin size={16} className="text-accent" />
                  <span className="text-sm uppercase tracking-widest font-bold text-text">{item.country || item.location}</span>
                </div>
              )}

              <div className="space-y-6 mb-12">
                <p className="text-text/75 leading-relaxed font-light">
                  {item.details}
                </p>
                
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-text/5 border border-text/10 flex items-center justify-center text-accent">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-text/50 uppercase font-bold tracking-widest">Availability</p>
                      <p className="text-sm font-bold text-text">Daily / Flexible</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-text/5 border border-text/10 flex items-center justify-center text-accent">
                      <DirhamIcon size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-text/50 uppercase font-bold tracking-widest">Price Starting From</p>
                      <p className="text-sm font-bold text-text">{data?.settings.currency || 'AED'} {item.price}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto">
                <button 
                  onClick={() => {
                    onClose();
                    onBookClick();
                  }}
                  className="w-full bg-accent text-[#080E18] py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-110 transition-all shadow-xl shadow-accent/20 cursor-pointer"
                >
                  Request Booking
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
