/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ServiceAreaSection} from './components/ServiceAreaSection';
import {ServicesSection} from './components/ServicesSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {WhyChooseUs} from './components/WhyChooseUs';
import {mapServiceToFormOption} from './utils/quoteForm';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(mapServiceToFormOption(serviceTitle));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#141715]">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#84cc16] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0b1610]"
      >
        Skip to main content
      </a>

      <Header />

      <main>
        <Hero />
        <ServicesSection onSelectService={handleSelectService} />
        <GallerySection />
        <WhyChooseUs />
        <AboutSection />
        <TestimonialsSection />
        <ServiceAreaSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer onSelectService={handleSelectService} />
    </div>
  );
}
