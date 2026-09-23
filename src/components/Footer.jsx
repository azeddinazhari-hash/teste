import React from 'react';
import { Truck, Phone, Mail, MapPin, ChevronRight, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-brand-black border-t border-brand-gold/20 pt-16 pb-12 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-200 dark:border-white/10">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold-sm">
                <Truck className="w-6 h-6 text-brand-black font-bold" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-wider text-slate-900 dark:text-white">
                  AZH<span className="text-brand-gold">&</span>MED
                </span>
                <span className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold -mt-1">
                  {t.hero.slogan}
                </span>
              </div>
            </div>

            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-light max-w-md">
              {t.footer.desc}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold text-amber-400 uppercase tracking-widest">
              {t.footer.tagline}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-slate-900 dark:text-white font-bold text-base uppercase tracking-wider">{t.footer.navTitle}</h3>
            <ul className="space-y-2.5">
              {[
                { name: t.nav.home, href: '#hero' },
                { name: t.nav.services, href: '#services' },
                { name: t.nav.equipment, href: '#camion' },
                { name: t.nav.whyUs, href: '#pourquoi' },
                { name: t.nav.gallery, href: '#galerie' },
                { name: t.nav.quoteBtn, href: '#devis' },
                { name: t.nav.contact, href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-500 dark:text-slate-400 hover:text-brand-gold text-sm transition-colors inline-flex items-center gap-2 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all rtl:rotate-180" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-slate-900 dark:text-white font-bold text-base uppercase tracking-wider">{t.footer.contactTitle}</h3>
            
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-brand-gold transition-colors p-3 rounded-xl bg-white dark:bg-brand-card border border-slate-100 dark:border-white/5 hover:border-brand-gold/30"
              >
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Téléphone</span>
                  <span className="font-bold text-slate-900 dark:text-white">{COMPANY_INFO.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-brand-gold transition-colors p-3 rounded-xl bg-white dark:bg-brand-card border border-slate-100 dark:border-white/5 hover:border-brand-gold/30"
              >
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Email</span>
                  <span className="font-bold text-slate-900 dark:text-white">{COMPANY_INFO.email}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 p-3 rounded-xl bg-white dark:bg-brand-card border border-slate-100 dark:border-white/5">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <div>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Siège & Intervention</span>
                  <span className="font-bold text-slate-900 dark:text-white">{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-light">
          <p>{t.footer.rights}</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-brand-gold hover:bg-slate-100 dark:bg-slate-800 transition-all border border-slate-200 dark:border-white/10"
          >
            <span>{t.footer.top}</span>
            <ArrowUp className="w-4 h-4 text-brand-gold" />
          </button>
        </div>

      </div>
    </footer>
  );
}
