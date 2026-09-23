import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white dark:bg-brand-black relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 relative">
          
          {t.howItWorks.steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group rounded-2xl bg-white dark:bg-brand-card p-6 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Step Number Badge */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center text-brand-black font-extrabold text-xl shadow-gold-sm mb-6 group-hover:scale-110 transition-transform">
                {step.number}
              </div>

              {/* Title & Desc */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Step connector line for desktop */}
              {index < t.howItWorks.steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-4 w-8 h-[2px] bg-gradient-to-r from-brand-gold/40 to-transparent z-20 pointer-events-none" />
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
