import React, { useState } from 'react';
import FamilyHero from '../components/family/FamilyHero';
import FamilyRoomsGrid from '../components/family/FamilyRoomsGrid';
import FamilyNightlife from '../components/family/FamilyNightlife';
import FamilyDining from '../components/family/FamilyDining';
import FamilyCafe from '../components/family/FamilyCafe';
import FamilyPricingCalculator from '../components/family/FamilyPricingCalculator';
import FamilyPools from '../components/family/FamilyPools';
import FamilyKidsClub from '../components/family/FamilyKidsClub';
import FamilyEntertainment from '../components/family/FamilyEntertainment';
import FamilyWorkspaces from '../components/family/FamilyWorkspaces';
import FamilyAdventures from '../components/family/FamilyAdventures';
import FamilyFaqConcierge from '../components/family/FamilyFaqConcierge';
import BookingModal from '../components/home/BookingModal';

const Family = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData({
      category: 'family',
      ...data
    });
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setModalInitialData({});
  };

  return (
    <main className="bg-stone-950 text-stone-100 selection:bg-emerald-500 selection:text-white min-h-screen">
      {/* SECTION 1: FAMILY HERO & MULTI-GEN RESORT SHOWCASE */}
      <FamilyHero onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 2: GRAND FAMILY SUITES, BUNK ROOMS & VILLAS */}
      <FamilyRoomsGrid onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 3: FAMILY EVENING FESTIVITIES, BONFIRES & STARLIGHT PIXAR CINEMA */}
      <FamilyNightlife onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 4: FAMILY DINING ARRANGEMENTS, GRAND BUFFETS & KIDS EAT FREE */}
      <FamilyDining onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 5: ARTISAN BAKERY, GELATO BAR & KID CAFÉ */}
      <FamilyCafe onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 6: INTERACTIVE FAMILY PACKAGE & PRICE CALCULATOR (PRICES ARRANGEMENTS) */}
      <FamilyPricingCalculator onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 7: FAMILY WATERPARK, SPLASH ISLAND & ZERO-ENTRY LAGOON */}
      <FamilyPools onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 8: KIDS ADVENTURE CLUB & CERTIFIED CHILDCARE */}
      <FamilyKidsClub onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 9: TEEN GAMING ARENA, VR & FAMILY ENTERTAINMENT */}
      <FamilyEntertainment onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 10: PARENT EXECUTIVE WORKSPACES & REMOTE NOMAD LOUNGES */}
      <FamilyWorkspaces onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 11: MULTI-GEN FAMILY OUTDOOR ADVENTURES & WATERSPORTS */}
      <FamilyAdventures onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 12: FAMILY CONCIERGE, CHILD SAFETY & FAQ */}
      <FamilyFaqConcierge onOpenBookingModal={handleOpenBookingModal} />

      {/* INTERACTIVE VIP BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialData={modalInitialData}
      />
    </main>
  );
};

export default Family;
