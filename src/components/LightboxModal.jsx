import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function LightboxModal({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 animate-fadeIn">
      
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-slate-900 dark:text-white hover:bg-brand-gold hover:text-black transition-colors z-50"
        aria-label="Fermer"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={onPrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-slate-900 dark:text-white hover:bg-brand-gold hover:text-black transition-colors z-50"
        aria-label="Image précédente"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-slate-900 dark:text-white hover:bg-brand-gold hover:text-black transition-colors z-50"
        aria-label="Image suivante"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Modal Card Content */}
      <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
        <div className="relative rounded-2xl overflow-hidden border border-brand-gold/40 shadow-2xl bg-white dark:bg-brand-card">
          <img
            src={item.image}
            alt={item.alt || item.title}
            className="max-h-[70vh] w-auto object-contain mx-auto"
          />
          
          <div className="p-6 bg-white dark:bg-brand-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10">
            <div>
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-brand-gold text-black">
                {item.category}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{item.title}</h3>
            </div>
            <a
              href="#devis"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-gradient-gold text-black font-bold text-sm hover:scale-105 transition-transform"
            >
              Demander un devis pour ce matériel
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
