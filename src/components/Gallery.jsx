import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/content';
import LightboxModal from './LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export default function Gallery() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [t.gallery.all, 'Camion Grue', 'Levage', 'Chantier', 'Transport', 'Manutention'];

  const filteredItems = activeCategory === t.gallery.all || activeCategory === 'Tous'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="galerie" className="py-24 bg-slate-50 dark:bg-brand-dark relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.gallery.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-brand-gold text-brand-black shadow-gold-sm scale-105'
                  : 'bg-white dark:bg-brand-card text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:text-white border border-slate-100 dark:border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredItems.map((item) => {
            const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);

            return (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(originalIndex)}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-brand-card border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:shadow-card-dark"
              >
                {/* Image */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Hover Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex justify-end">
                    <div className="w-10 h-10 rounded-full bg-brand-gold/20 backdrop-blur-md border border-brand-gold/40 flex items-center justify-center text-brand-gold group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-black transition-all">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <span className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider rounded-md bg-brand-gold text-black inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal Trigger */}
      {lightboxIndex !== null && (
        <LightboxModal
          item={GALLERY_ITEMS[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

    </section>
  );
}
