import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Equipment from '../components/Equipment';
import WhyUs from '../components/WhyUs';
import HowItWorks from '../components/HowItWorks';
import Gallery from '../components/Gallery';
import QuoteForm from '../components/QuoteForm';
import Contact from '../components/Contact';
import MapSection from '../components/MapSection';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import FloatingCallMobile from '../components/FloatingCallMobile';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-black text-slate-100 flex flex-col font-sans selection:bg-brand-gold selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Equipment />
        <WhyUs />
        <HowItWorks />
        <Gallery />
        <QuoteForm />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingCallMobile />
    </div>
  );
}
