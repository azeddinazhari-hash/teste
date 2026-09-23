import React from 'react';
import { ShieldCheck, Crosshair, Handshake, Zap, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  1: ShieldCheck,
  2: Crosshair,
  3: Handshake,
  4: Zap,
  5: Award,
};

export default function WhyUs() {
  const { t } = useLanguage();

  return (
    <section id="pourquoi" className="py-24 bg-slate-50 dark:bg-brand-dark relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.whyUs.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.whyUs.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* 5 Pillars Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {t.whyUs.items.map((item, index) => {
            const IconComponent = iconMap[item.id] || ShieldCheck;

            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl bg-white dark:bg-brand-card p-8 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-gold-sm ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1 border-brand-gold/30 bg-gradient-to-b from-brand-card to-amber-950/20' : ''
                }`}
              >
                {/* Number Watermark */}
                <div className="absolute top-4 right-6 text-5xl font-black text-slate-900 dark:text-white/5 group-hover:text-brand-gold/10 transition-colors pointer-events-none">
                  0{item.id}
                </div>

                <div className="space-y-6 relative z-10">
                  
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold text-amber-400 px-3 py-1 rounded-md bg-white/5 border border-slate-200 dark:border-white/10">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm font-light leading-relaxed">
                      "{item.desc}"
                    </p>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
