import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FleetShowcase } from './components/FleetShowcase';
import { ProjectsGallery } from './components/ProjectsGallery';
import { WhyUsSection } from './components/WhyUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteCalculatorModal } from './components/QuoteCalculatorModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleOpenQuoteModal = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-cairo">
      {/* Top Header Navigation */}
      <Header onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* About Section - من نحن */}
        <AboutSection />

        {/* Services Section - خدمات المهل للنقليات */}
        <ServicesSection 
          onSelectServiceForQuote={(serviceTitle) => handleOpenQuoteModal(serviceTitle)} 
        />

        {/* Fleet Showcase - أسطول المهل للنقليات */}
        <FleetShowcase onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Projects Gallery - معرض أعمالنا بالنقل */}
        <ProjectsGallery />

        {/* Why Choose Us - مميزات شركة المهل للنقليات */}
        <WhyUsSection />

        {/* Contact Section - التواصل والمقر */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Quote Estimator Modal */}
      <QuoteCalculatorModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedService={preselectedService}
      />

      {/* Sticky Floating Quick Contact Actions */}
      <FloatingWhatsApp />
    </div>
  );
}
