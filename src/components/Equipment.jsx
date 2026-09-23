import React from 'react';
import { CheckCircle2, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Equipment() {
  const { t } = useLanguage();

  return (
    <section id="camion" className="py-24 bg-white dark:bg-brand-black relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.equipment.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.equipment.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.equipment.subtitle}
          </p>
        </div>

        {/* Feature Grid & Main Equipment Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-16">
          
          {/* Left Column: Large Image Display */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-brand-gold/30 shadow-2xl group">
              <video
                src="/images/vidio1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[380px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
              
              {/* Floating Badge on Image */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white dark:bg-brand-card/90 backdrop-blur-md border border-brand-gold/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold flex items-center justify-center text-black font-bold shrink-0">
                    <Truck className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-extrabold text-lg">{t.equipment.cardTitle}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs font-light">{t.equipment.cardSub}</p>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
                    {t.equipment.badgeOperational}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Features & CTA */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-slate-200 dark:border-white/10 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
                {t.hero.statSafety}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {t.equipment.subTitle2}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light">
                {t.equipment.subDesc}
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-4 pt-2">
              {t.equipment.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-brand-card/60 border border-slate-100 dark:border-white/5 hover:border-brand-gold/30 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-200 text-sm font-semibold">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#devis"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-gold text-black font-extrabold text-base shadow-gold-sm hover:shadow-gold-glow hover:scale-105 transition-all duration-300"
              >
                {t.equipment.btnIntervention}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
