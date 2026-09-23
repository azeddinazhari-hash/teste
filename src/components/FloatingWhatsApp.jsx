import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(false);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    "Bonjour AZH&MED, je souhaite obtenir des informations pour une location de camion grue."
  )}`;

  return (
    <div className="fixed bottom-6 right-6 rtl:left-6 rtl:right-auto z-40 flex items-center gap-3">
      
      {/* Tooltip */}
      {showTooltip && (
        <div className="hidden sm:block px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-semibold shadow-xl border border-brand-gold/30 animate-fadeIn whitespace-nowrap">
          {t.floating.waTooltip}
        </div>
      )}

      {/* Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative group w-14 h-14 rounded-full bg-emerald-500 text-slate-900 dark:text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border-2 border-emerald-400"
        aria-label="WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30 -z-10" />
      </a>

    </div>
  );
}
