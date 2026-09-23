import React from 'react';
import { Truck, Anchor, Package, ArrowUpRight, HardHat, Wrench, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  location: Truck,
  levage: Anchor,
  transport: Package,
  chargement: ArrowUpRight,
  intervention: HardHat,
  manutention: Wrench,
};

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-brand-dark relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.services.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {t.services.items.map((service) => {
            const IconComponent = iconMap[service.id] || Truck;

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white dark:bg-brand-card p-8 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-card-dark flex flex-col justify-between"
              >
                <div className="space-y-6 relative z-10">
                  
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-gold/20 to-amber-500/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-black transition-all duration-300 shadow-gold-sm">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-slate-200 dark:border-white/10">
                      {service.highlight}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link / Action */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5 relative z-10">
                  <a
                    href="#devis"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 group-hover:text-brand-gold transition-colors"
                  >
                    {t.services.requestBtn}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-slate-200 dark:bg-slate-900/90 border border-brand-gold/20 shadow-xl max-w-3xl mx-auto">
            <div className="text-left space-y-1">
              <h4 className="text-slate-900 dark:text-white font-bold text-lg">{t.services.customCallout}</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm">{t.services.customSub}</p>
            </div>
            <a
              href="#devis"
              className="shrink-0 px-6 py-3 rounded-xl bg-gradient-gold text-black font-extrabold text-sm hover:scale-105 transition-transform"
            >
              {t.services.customBtn}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
