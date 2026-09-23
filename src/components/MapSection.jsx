import React from 'react';
import { MapPin, Navigation, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MapSection() {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-24 bg-white dark:bg-brand-black relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.map.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.map.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.map.subtitle}
          </p>
        </div>

        {/* Map Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-12">
          
          {/* Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-brand-card p-8 border border-brand-gold/30 shadow-2xl space-y-6">
              
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center text-black font-extrabold shrink-0 shadow-gold-sm">
                  <Navigation className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.map.baseTitle}</h3>
                  <p className="text-amber-400 text-sm font-semibold">{t.map.baseSub}</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/10 text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                <div className="flex items-start gap-3">
                  <Compass className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <p>{t.map.desc1}</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <p>{t.map.desc2}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <a
                  href="#devis"
                  className="w-full py-3.5 rounded-xl bg-slate-200 dark:bg-slate-900 border border-brand-gold/30 text-amber-300 font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-black transition-all"
                >
                  {t.map.btnCheck}
                </a>
              </div>

            </div>
          </div>

          {/* Interactive Map Iframe Display */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-2 border-brand-gold/30 shadow-2xl h-[420px] relative bg-white dark:bg-brand-card">
            
            <iframe
              title="Carte Zone d'Intervention AZH&MED Casablanca Maroc"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106376.5367523789!2d-7.669394628469315!3d33.5724108169123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca%2C%20Morocco!5e0!3m2!1sen!2sma!4v1710000000000!5m2!1sen!2sma"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Coverage Badge */}
            <div className="absolute top-4 left-4 rtl:right-4 rtl:left-auto px-4 py-2 rounded-xl bg-white dark:bg-brand-black/90 border border-brand-gold/40 backdrop-blur-md flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                {t.map.badgeActive}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
