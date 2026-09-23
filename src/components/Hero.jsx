import React from 'react';
import { Phone, FileText, MapPin, ShieldCheck, Clock, Truck } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Background Crane Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-crane.jpg"
          alt="Camion grue AZH&MED Casablanca"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-subtle"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/60" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
            
            {/* Location Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/30 backdrop-blur-md">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 animate-bounce" />
              <span className="text-xs sm:text-sm font-semibold text-amber-300">
                {t.hero.badge}
              </span>
            </div>

            {/* Main Title & Slogan */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
                {t.hero.title}
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wider text-amber-400 uppercase">
                {t.hero.slogan}
              </h2>
            </div>

            {/* Subtitle / Description */}
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              "{t.hero.tagline}"
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start rtl:lg:justify-end gap-4 pt-4">
              <a
                href="#devis"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-gold text-brand-black font-extrabold text-base sm:text-lg shadow-gold-glow hover:shadow-gold-glow hover:scale-[1.02] transition-all duration-300"
              >
                <FileText className="w-5 h-5" />
                {t.hero.btnQuote}
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white font-bold text-base sm:text-lg border border-brand-gold/40 hover:border-brand-gold hover:bg-slate-100 dark:bg-slate-800 transition-all duration-300 group"
              >
                <Phone className="w-5 h-5 text-brand-gold group-hover:rotate-12 transition-transform" />
                {t.hero.btnCall}
              </a>
            </div>

            {/* Quick Feature Badges */}
            <div className="pt-8 border-t border-slate-200 dark:border-white/10 grid grid-cols-3 gap-4 text-center sm:text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white text-xs sm:text-sm font-bold">{t.hero.stat247}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">{t.hero.stat247Sub}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white text-xs sm:text-sm font-bold">{t.hero.statSafety}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">{t.hero.statSafetySub}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-brand-gold/20 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white text-xs sm:text-sm font-bold">{t.hero.statMorocco}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">{t.hero.statMoroccoSub}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Hero Truck Card */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <div className="relative rounded-2xl overflow-hidden border border-brand-gold/30 shadow-2xl group bg-white dark:bg-brand-card">
              <img
                src="/images/truck-1.jpg"
                alt="Camion grue AZH&MED en service"
                className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
              
              <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-brand-gold text-black">
                  Matériel Certifié
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t.hero.truckTitle}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm font-light">
                  {t.hero.truckSub}
                </p>
              </div>
            </div>

            {/* Glowing Accent Ring */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-2xl -z-10 pointer-events-none" />
          </div>

        </div>
      </div>

    </section>
  );
}
