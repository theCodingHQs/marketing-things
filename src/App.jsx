import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import { AGENCY_INFO, getWhatsAppUrl } from './data/agencyData';
import { WhatsAppIcon } from './components/icons/ColorIcons';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  // Service buttons open a WhatsApp chat with a relevant pre-filled message
  const openWhatsApp = (message) => {
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-white text-ink-900 relative selection:bg-brand-600 selection:text-white w-full max-w-full overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="w-full max-w-full overflow-x-hidden">
        {/* Hero Section */}
        <Hero />

        {/* Core Services Section */}
        <ServicesSection
          onSelectService={(service) =>
            openWhatsApp(`Hi Marketing Things Team, I am interested in: ${service}. Please share the details.`)
          }
        />

        {/* Closing WhatsApp button */}
        <div className="flex justify-center px-4 sm:px-6 lg:px-8 pb-16">
          <a
            href={AGENCY_INFO.contacts.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white text-base font-bold uppercase tracking-wide rounded-xl transition-colors"
          >
            <WhatsAppIcon className="w-6 h-6" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </main>

      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
