import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import Services from './components/Services';
import PainPoints from './components/PainPoints';
import CareerJourney from './components/CareerJourney';
import StrategyComparison from './components/StrategyComparison';
import WhoWeHelp from './components/WhoWeHelp';
import Testimonials from './components/Testimonials';
import ConsultationModal from './components/ConsultationModal';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');

  const handleOpenModal = (topic = '') => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalTopic('');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FAFAFC' }}>
      
      {/* Navigation Header */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Main Content Layout */}
      <main style={{ flex: 1 }}>
        <Hero onOpenModal={handleOpenModal} />
        <MetricsBar />
        <Services onOpenModal={handleOpenModal} />
        <PainPoints onOpenModal={handleOpenModal} />
        <CareerJourney onOpenModal={handleOpenModal} />
        <StrategyComparison onOpenModal={handleOpenModal} />
        <WhoWeHelp onOpenModal={handleOpenModal} />
        <Testimonials onOpenModal={handleOpenModal} />
      </main>

      {/* Footer & Final Call to Action */}
      <Footer onOpenModal={handleOpenModal} />

      {/* Floating WhatsApp Quick Chat Widget */}
      <WhatsAppWidget />

      {/* Consultation Booking Modal */}
      <ConsultationModal 
        isOpen={modalOpen} 
        onClose={handleCloseModal} 
        initialTopic={modalTopic}
      />

    </div>
  );
}
