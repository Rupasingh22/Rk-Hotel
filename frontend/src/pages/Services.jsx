import React, { useState } from 'react';
import ServicesHero from '../components/services/ServicesHero';
import ServicesDirectory from '../components/services/ServicesDirectory';
import SpaWellnessSection from '../components/services/SpaWellnessSection';
import HauteDiningSection from '../components/services/HauteDiningSection';
import VipMobilitySection from '../components/services/VipMobilitySection';
import EventsWeddingsSection from '../components/services/EventsWeddingsSection';
import ButlerConciergeSection from '../components/services/ButlerConciergeSection';
import ServicePackageBuilder from '../components/services/ServicePackageBuilder';
import ServiceReviewsAccolades from '../components/services/ServiceReviewsAccolades';
import ServiceFaqGuarantee from '../components/services/ServiceFaqGuarantee';
import BookingModal from '../components/home/BookingModal';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData(data);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setModalInitialData({});
  };

  const handleSelectQuickCategory = (category) => {
    setActiveCategory(category);
  };

  return (
    <main className="bg-stone-50 text-stone-800 selection:bg-amber-500 selection:text-white">
      
      {/* SECTION 1: HERO BANNER & CONCIERGE SEARCH */}
      <ServicesHero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSelectQuickCategory={handleSelectQuickCategory}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 2: COMPREHENSIVE CATEGORIZED SERVICES DIRECTORY */}
      <ServicesDirectory
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchTerm={searchTerm}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 3: ROYAL AYURVEDIC SPA & HYDROTHERAPY SANCTUARY */}
      <SpaWellnessSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 4: HAUTE GASTRONOMY & PRIVATE CELLAR DINING */}
      <HauteDiningSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 5: VIP MOBILITY, CHAUFFEUR & AVIATION TRANSFERS */}
      <VipMobilitySection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 6: GRAND CELEBRATIONS, ROYAL WEDDINGS & SUMMITS */}
      <EventsWeddingsSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 7: IN-SUITE 24/7 BUTLER CARE & BEDTIME SLEEP RITUAL CUSTOMIZER */}
      <ButlerConciergeSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 8: INTERACTIVE VIP EXPERIENCE & PACKAGE COST CALCULATOR */}
      <ServicePackageBuilder
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* SECTION 9: GUEST SERVICE TESTIMONIALS & GLOBAL ACCOLADES */}
      <ServiceReviewsAccolades />

      {/* SECTION 10: SEARCHABLE SERVICE FAQ, VIP DELIGHT GUARANTEE & CONCIERGE HOTLINE */}
      <ServiceFaqGuarantee
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* INTERACTIVE VIP RESERVATION MODAL */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialData={modalInitialData}
      />

    </main>
  );
};

export default Services;
