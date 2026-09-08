import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import Services from './components/Services';
import HomeVacancies from './components/HomeVacancies';
import CareerJourney from './components/CareerJourney';
import StrategyComparison from './components/StrategyComparison';
import WhoWeHelp from './components/WhoWeHelp';
import Testimonials from './components/Testimonials';
import ConsultationModal from './components/ConsultationModal';
import WeeklyJobsModal from './components/WeeklyJobsModal';
import JobsAdminModal from './components/JobsAdminModal';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import { getSavedJobs, saveJobsToStorage, getSavedWeekInfo, saveWeekInfoToStorage } from './data/jobsData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');

  // Weekly Jobs state
  const [jobsModalOpen, setJobsModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [jobsSearchTerm, setJobsSearchTerm] = useState('');
  const [jobs, setJobs] = useState([]);
  const [weekInfo, setWeekInfo] = useState({});

  useEffect(() => {
    setJobs(getSavedJobs());
    setWeekInfo(getSavedWeekInfo());
  }, []);

  const handleOpenJobsModal = (searchTerm = '') => {
    setJobsSearchTerm(typeof searchTerm === 'string' ? searchTerm : '');
    setJobsModalOpen(true);
  };

  const handleOpenModal = (topic = '') => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalTopic('');
  };

  const handleSaveJobs = (newJobs) => {
    setJobs(newJobs);
    saveJobsToStorage(newJobs);
  };

  const handleSaveWeekInfo = (newMeta) => {
    setWeekInfo(newMeta);
    saveWeekInfoToStorage(newMeta);
  };

  const handleClearAllJobs = () => {
    setJobs([]);
    saveJobsToStorage([]);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#FAFAFC' }}>
      
      {/* Navigation Header */}
      <Navbar 
        onOpenModal={handleOpenModal} 
        onOpenJobsModal={() => handleOpenJobsModal()} 
      />

      {/* Main Content Layout */}
      <main style={{ flex: 1 }}>
        <Hero 
          onOpenModal={handleOpenModal} 
          onOpenJobsModal={() => handleOpenJobsModal()}
        />
        <MetricsBar />
        <Services 
          onOpenModal={handleOpenModal} 
          onOpenJobsModal={() => handleOpenJobsModal()}
        />
        <HomeVacancies 
          jobs={jobs}
          weekInfo={weekInfo}
          onOpenModal={handleOpenModal} 
          onOpenJobsModal={handleOpenJobsModal}
        />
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

      {/* Weekly Jobs Modal / View */}
      <WeeklyJobsModal
        isOpen={jobsModalOpen}
        onClose={() => setJobsModalOpen(false)}
        jobs={jobs}
        weekInfo={weekInfo}
        initialSearch={jobsSearchTerm}
        onOpenModal={handleOpenModal}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Admin Jobs Management Modal */}
      <JobsAdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        jobs={jobs}
        weekInfo={weekInfo}
        onSaveJobs={handleSaveJobs}
        onSaveWeekInfo={handleSaveWeekInfo}
        onClearAllJobs={handleClearAllJobs}
      />

    </div>
  );
}
