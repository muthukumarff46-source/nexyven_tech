import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilityRibbon } from './components/CapabilityRibbon';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChoose } from './components/WhyChoose';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { CTASection } from './components/CTASection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { LoadingScreen } from './components/LoadingScreen';

const PORTFOLIO_TO_SERVICE_MAP = {
  'Business Websites': 'Website Development',
  'E-commerce Platforms': 'E-commerce Development',
  'Custom Applications': 'Custom Software Development',
  'AI Automation': 'AI Automation',
};

export default function App() {
  const [modalState, setModalState] = useState({ item: null, type: 'service' });
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenService = useCallback((service) => {
    setModalState({ item: service, type: 'service' });
  }, []);

  const handleOpenProject = useCallback((project) => {
    setModalState({ item: project, type: 'project' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState({ item: null, type: 'service' });
  }, []);

  const handleModalAction = useCallback(
    (item) => {
      const mappedService =
        modalState.type === 'service'
          ? item.title
          : PORTFOLIO_TO_SERVICE_MAP[item.category] || 'Digital Solutions';
      setPreselectedService(mappedService);
      setModalState({ item: null, type: 'service' });
      setTimeout(() => scrollToSection('contact'), 120);
    },
    [modalState.type, scrollToSection]
  );

  const handleClearPreselectedService = useCallback(() => {
    setPreselectedService('');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />
      <div className="min-h-screen bg-ivory text-obsidian">
        <Navbar onStartProject={() => scrollToSection('contact')} />

        <main>
          <Hero
            onExploreServices={() => scrollToSection('services')}
            onStartProject={() => scrollToSection('contact')}
          />
          <CapabilityRibbon />
          <About onExploreServices={() => scrollToSection('services')} />
          <Services onSelectService={handleOpenService} />
          <WhyChoose />
          <Portfolio onSelectProject={handleOpenProject} />
          <Process />
          <CTASection
            onStartProject={() => scrollToSection('contact')}
            onContactTeam={() => scrollToSection('contact')}
          />
          <Contact
            preselectedService={preselectedService}
            onClearPreselectedService={handleClearPreselectedService}
          />
        </main>

        <Footer onSelectService={handleOpenService} />

        <DetailModal
          item={modalState.item}
          type={modalState.type}
          onClose={handleCloseModal}
          onRequestAction={handleModalAction}
        />
      </div>
    </MotionConfig>
  );
}
