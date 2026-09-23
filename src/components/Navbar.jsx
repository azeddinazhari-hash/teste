import React, { useState, useEffect, useRef } from 'react';
import { Phone, Menu, X, ChevronRight, Truck, Globe, ChevronDown, Sun, Moon } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#hero' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.equipment, href: '#camion' },
    { name: t.nav.whyUs, href: '#pourquoi' },
    { name: t.nav.gallery, href: '#galerie' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ];

  const activeLangObj = languages.find((l) => l.code === lang) || languages[0];

  return (
    <header
      dir="ltr"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-brand-black/95 backdrop-blur-md border-b border-brand-gold/20 shadow-lg py-3'
          : 'bg-gradient-to-b from-brand-black/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-brand-gold via-amber-500 to-amber-600 flex items-center justify-center shadow-gold-sm group-hover:scale-105 transition-transform duration-300">
              <Truck className="w-6 h-6 text-brand-black font-bold" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl sm:text-2xl tracking-wider text-slate-900 dark:text-white flex items-center gap-1 font-sans">
                AZH<span className="text-brand-gold">&</span>MED
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-amber-400 font-semibold -mt-1">
                {t.hero.slogan}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-gold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls: Theme + Language Selector + Call + Quote Button */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-white/10 hover:border-brand-gold/50 text-slate-700 dark:text-slate-200 transition-all"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-brand-gold" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Language Switcher Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-brand-gold/50 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all"
                aria-label="Sélectionner la langue"
              >
                <Globe className="w-4 h-4 text-brand-gold" />
                <span>{activeLangObj.flag}</span>
                <span className="uppercase">{activeLangObj.code}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-brand-card border border-brand-gold/30 shadow-2xl overflow-hidden py-1 z-50 animate-fadeIn">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2 text-xs font-semibold transition-colors ${
                        lang === l.code
                          ? 'bg-brand-gold text-black font-extrabold'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-brand-gold'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.name}</span>
                      </span>
                      {lang === l.code && <span className="text-xs">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Call Button */}
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-brand-gold text-xs font-semibold transition-colors px-2 py-1.5"
            >
              <Phone className="w-4 h-4 text-brand-gold animate-pulse" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            
            {/* Quote CTA Button */}
            <a
              href="#devis"
              className="relative group overflow-hidden rounded-lg bg-gradient-gold px-5 py-2 text-sm font-bold text-brand-black shadow-gold-sm hover:shadow-gold-glow transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                {t.nav.quoteBtn}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Controls - Clean & Simple */}
          <div className="flex items-center gap-2 lg:hidden">

            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 transition-all"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-brand-gold text-black hover:bg-amber-400 transition-all focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white dark:bg-brand-dark/98 backdrop-blur-xl border-b border-brand-gold/20 shadow-2xl z-40">
          <div className="px-5 py-6 space-y-1 max-w-md mx-auto">
            
            {/* Nav Links */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-gold py-3 border-b border-slate-100 dark:border-white/5 transition-colors group"
              >
                <ChevronRight className="w-4 h-4 text-brand-gold/50 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                {link.name}
              </a>
            ))}

            {/* Language Switcher in Drawer */}
            <div className="pt-4 pb-2">
              <p className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-semibold mb-3">Langue / اللغة</p>
              <div className="flex items-center gap-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
                      lang === l.code
                        ? 'bg-brand-gold text-black shadow-gold-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="#devis"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3.5 rounded-xl bg-gradient-gold text-brand-black font-bold text-base shadow-gold-sm"
              >
                {t.nav.quoteBtn}
              </a>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold text-base border border-slate-200 dark:border-slate-700"
              >
                <Phone className="w-5 h-5 text-brand-gold" />
                {t.nav.callBtn} : {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
