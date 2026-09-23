import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Calendar, MapPin, Phone, Mail, User, Truck, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export default function QuoteForm() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    serviceType: 'Location camion grue',
    desiredDate: '',
    interventionLocation: '',
    deliveryLocation: '',
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceOptions = [
    'Location camion grue',
    'Levage de charges',
    'Transport de marchandises',
    'Chargement / déchargement',
    'Intervention chantier',
    'Autre service'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = t.quoteForm.errors.fullName;
    if (!formData.phone.trim()) {
      newErrors.phone = t.quoteForm.errors.phoneRequired;
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = t.quoteForm.errors.phoneInvalid;
    }
    if (!formData.city.trim()) newErrors.city = t.quoteForm.errors.city;
    if (!formData.description.trim()) newErrors.description = t.quoteForm.errors.description;
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Format message for WhatsApp
    const message = `🏗️ *NOUVELLE DEMANDE DE DEVIS - AZH&MED* 🏗️\n\n` +
      `👤 *Nom complet :* ${formData.fullName}\n` +
      `📞 *Téléphone :* ${formData.phone}\n` +
      (formData.email ? `📧 *Email :* ${formData.email}\n` : '') +
      `📍 *Ville :* ${formData.city}\n` +
      `⚙️ *Service :* ${formData.serviceType}\n` +
      (formData.desiredDate ? `📅 *Date souhaitée :* ${formData.desiredDate}\n` : '') +
      (formData.interventionLocation ? `🏗️ *Lieu d'intervention :* ${formData.interventionLocation}\n` : '') +
      (formData.deliveryLocation ? `🚚 *Lieu de livraison :* ${formData.deliveryLocation}\n` : '') +
      `\n📝 *Description du besoin :*\n${formData.description}`;

    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(whatsappUrl, '_blank');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        city: '',
        serviceType: 'Location camion grue',
        desiredDate: '',
        interventionLocation: '',
        deliveryLocation: '',
        description: '',
      });
    }, 600);
  };

  return (
    <section id="devis" className="py-24 bg-white dark:bg-brand-black relative">
      
      {/* Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-brand-gold font-extrabold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 inline-block">
            {t.quoteForm.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.quoteForm.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg font-light max-w-2xl mx-auto">
            {t.quoteForm.subtitle}
          </p>
        </div>

        {/* Form Container */}
        <div className="mt-12 rounded-3xl bg-white dark:bg-brand-card p-6 sm:p-10 border border-brand-gold/30 shadow-2xl relative">
          
          {isSubmitted ? (
            <div className="text-center py-12 space-y-6 animate-fadeIn">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{t.quoteForm.successTitle}</h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  {t.quoteForm.successDesc}
                </p>
              </div>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-8 py-3 rounded-xl bg-brand-gold text-black font-extrabold text-sm hover:scale-105 transition-transform"
              >
                {t.quoteForm.btnAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Nom & Téléphone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelFullName}
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={t.quoteForm.phFullName}
                      className={`w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border ${
                        errors.fullName ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-brand-gold'
                      } outline-none transition-colors text-sm`}
                    />
                  </div>
                  {errors.fullName && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelPhone}
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.quoteForm.phPhone}
                      className={`w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border ${
                        errors.phone ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-brand-gold'
                      } outline-none transition-colors text-sm`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.phone}</p>}
                </div>
              </div>

              {/* Row 2: Email & Ville */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelEmail}
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.quoteForm.phEmail}
                      className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border border-slate-200 dark:border-white/10 focus:border-brand-gold outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelCity}
                  </label>
                  <div className="relative">
                    <MapPin className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder={t.quoteForm.phCity}
                      className={`w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border ${
                        errors.city ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-brand-gold'
                      } outline-none transition-colors text-sm`}
                    />
                  </div>
                  {errors.city && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.city}</p>}
                </div>
              </div>

              {/* Row 3: Service & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelService}
                  </label>
                  <div className="relative">
                    <Truck className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 focus:border-brand-gold outline-none transition-colors text-sm appearance-none"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-slate-200 dark:bg-slate-900 text-slate-900 dark:text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelDate}
                  </label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="desiredDate"
                      value={formData.desiredDate}
                      onChange={handleChange}
                      className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 focus:border-brand-gold outline-none transition-colors text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Lieu d'intervention & Lieu de livraison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelInterventionLoc}
                  </label>
                  <input
                    type="text"
                    name="interventionLocation"
                    value={formData.interventionLocation}
                    onChange={handleChange}
                    placeholder={t.quoteForm.phInterventionLoc}
                    className="w-full px-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border border-slate-200 dark:border-white/10 focus:border-brand-gold outline-none transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                    {t.quoteForm.labelDeliveryLoc}
                  </label>
                  <input
                    type="text"
                    name="deliveryLocation"
                    value={formData.deliveryLocation}
                    onChange={handleChange}
                    placeholder={t.quoteForm.phDeliveryLoc}
                    className="w-full px-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border border-slate-200 dark:border-white/10 focus:border-brand-gold outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  {t.quoteForm.labelDesc}
                </label>
                <div className="relative">
                  <FileText className="w-5 h-5 text-slate-500 dark:text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-4" />
                  <textarea
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder={t.quoteForm.phDesc}
                    className={`w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder-slate-500 border ${
                      errors.description ? 'border-red-500' : 'border-slate-200 dark:border-white/10 focus:border-brand-gold'
                    } outline-none transition-colors text-sm`}
                  />
                </div>
                {errors.description && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.description}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-gold text-brand-black font-extrabold text-base shadow-gold-sm hover:shadow-gold-glow hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    {t.quoteForm.btnSubmitting}
                  </span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.quoteForm.btnSubmit}
                  </>
                )}
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
