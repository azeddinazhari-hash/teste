import React from 'react';
import { Phone, Mail, MapPin, Globe, MessageSquare, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    "Bonjour AZH&MED, je souhaite avoir plus d'informations sur vos services de location de camion grue."
  )}`;

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-brand-dark relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.contact.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          
          {/* Phone Card */}
          <div className="rounded-2xl bg-white dark:bg-brand-card p-8 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.contact.phoneTitle}</h3>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{COMPANY_INFO.phone}</p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-gold font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-black transition-colors"
              >
                <Phone className="w-4 h-4" />
                {t.contact.btnCall}
              </a>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="rounded-2xl bg-white dark:bg-brand-card p-8 border border-emerald-500/20 hover:border-emerald-500/60 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.contact.waTitle}</h3>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{COMPANY_INFO.whatsappPhone}</p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-500 hover:text-black transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                {t.contact.btnWa}
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="rounded-2xl bg-white dark:bg-brand-card p-8 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.contact.emailTitle}</h3>
                <p className="text-base font-bold text-slate-900 dark:text-white mt-1 break-all">{COMPANY_INFO.email}</p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-brand-gold font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-black transition-colors"
              >
                <Send className="w-4 h-4" />
                {t.contact.btnEmail}
              </a>
            </div>
          </div>

          {/* Location & Zone Card */}
          <div className="rounded-2xl bg-white dark:bg-brand-card p-8 border border-slate-100 dark:border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.contact.locationTitle}</h3>
                <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">{COMPANY_INFO.location}</p>
                <span className="text-xs text-amber-400 font-semibold">{t.hero.badge}</span>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
              <a
                href="#map"
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
              >
                <Globe className="w-4 h-4 text-brand-gold" />
                {t.contact.btnMap}
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
