import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VisionValuesSection } from './components/VisionValuesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VentureDrawer } from './components/VentureDrawer';
import type { ContactTopic, PortfolioCategory, VentureDetail } from './data/portfolio';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [selectedVenture, setSelectedVenture] = useState<VentureDetail | null>(null);
  const [contactTopic, setContactTopic] = useState<ContactTopic>('General enquiry');

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPortfolio = useCallback(
    (category: PortfolioCategory, targetSection: 'businesses' | 'vision') => {
      if (targetSection === 'businesses') {
        setActiveFilter(category);
      }
      scrollToSection(targetSection);
    },
    [scrollToSection]
  );

  const handleEnquireFromDrawer = useCallback(
    (topic: ContactTopic) => {
      setContactTopic(topic);
      setSelectedVenture(null);
      window.setTimeout(() => {
        scrollToSection('contact');
      }, 60);
    },
    [scrollToSection]
  );

  const handleStartPartnership = useCallback(() => {
    setContactTopic('Future venture');
    scrollToSection('contact');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f1f35]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onSelectPortfolio={handleSelectPortfolio}
          onNavigate={scrollToSection}
        />
        <AboutSection />
        <PortfolioSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectVenture={setSelectedVenture}
        />
        <VisionValuesSection
          onSelectVenture={setSelectedVenture}
          onStartPartnership={handleStartPartnership}
        />
        <ContactSection
          selectedTopic={contactTopic}
          onTopicChange={setContactTopic}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      <VentureDrawer
        venture={selectedVenture}
        onClose={() => setSelectedVenture(null)}
        onEnquire={handleEnquireFromDrawer}
      />
    </div>
  );
}
