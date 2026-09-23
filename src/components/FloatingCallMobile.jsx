import React from 'react';
import { Phone, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingCallMobile() {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white dark:bg-brand-black/95 backdrop-blur-md border-t border-brand-gold/30 p-3 shadow-2xl">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-gold text-brand-black font-extrabold text-xs uppercase tracking-wider shadow-gold-sm"
        >
          <Phone className="w-4 h-4" />
          {t.floating.mobileCall}
        </a>

        <a
          href="#devis"
          className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider border border-slate-200 dark:border-white/10"
        >
          <FileText className="w-4 h-4 text-brand-gold" />
          {t.floating.mobileQuote}
        </a>
      </div>
    </div>
  );
}
