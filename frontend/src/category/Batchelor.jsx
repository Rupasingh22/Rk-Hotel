import React, { useState } from 'react';
import BachelorHero from '../components/bachelor/BachelorHero';
import BachelorRoomsGrid from '../components/bachelor/BachelorRoomsGrid';
import BachelorNightlife from '../components/bachelor/BachelorNightlife';
import BachelorDining from '../components/bachelor/BachelorDining';
import BachelorWorkspaces from '../components/bachelor/BachelorWorkspaces';
import BachelorGamingArena from '../components/bachelor/BachelorGamingArena';
import BachelorAdventures from '../components/bachelor/BachelorAdventures';
import BachelorFitness from '../components/bachelor/BachelorFitness';
import BachelorHangoverDetox from '../components/bachelor/BachelorHangoverDetox';
import BachelorSquadCalculator from '../components/bachelor/BachelorSquadCalculator';
import BachelorReviews from '../components/bachelor/BachelorReviews';
import BachelorFaqConcierge from '../components/bachelor/BachelorFaqConcierge';
import BookingModal from '../components/home/BookingModal';

const Batchelor = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData({
      category: 'batchelor',
      ...data
    });
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setModalInitialData({});
  };

  return (
    <main className="bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-white min-h-screen">
      
      {/* SECTION 1: EPIC BACHELOR HERO & HIGH-TECH STAYS SHOWCASE */}
      <BachelorHero onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 2: HIGH-TECH BACHELOR ROOM CATEGORIES & LOFT SUITES */}
      <BachelorRoomsGrid onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 3: ROOFTOP DJ LOUNGE, POOL PARTIES & VIP NIGHTLIFE */}
      <BachelorNightlife onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 4: 24/7 BACHELOR DINING: CRAFT PUB, ARTISAN CAFÉ & MIDNIGHT GRILLS */}
      <BachelorDining onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 5: HIGH-SPEED WORKSPACES & CREATOR/PODCAST STUDIOS */}
      <BachelorWorkspaces onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 6: NEXT-GEN GAMING ARENA, VR RACING & BILLIARDS */}
      <BachelorGamingArena onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 7: HIGH-ADRENALINE WATERSPORTS & COASTAL EXPEDITIONS */}
      <BachelorAdventures onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 8: IRON TEMPLE: 24/7 GYM & COLD PLUNGE RECOVERY */}
      <BachelorFitness onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 9: HANGOVER RECOVERY & WELLNESS DETOX CONCIERGE */}
      <BachelorHangoverDetox onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 10: SQUAD PACKAGE BUILDER & COST SPLITTER CALCULATOR */}
      <BachelorSquadCalculator onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 11: REAL BACHELOR GUEST STORIES & WALL OF FAME */}
      <BachelorReviews />

      {/* SECTION 12: BACHELOR FAQ, HOUSE RULES & 24/7 PARTY CONCIERGE */}
      <BachelorFaqConcierge onOpenBookingModal={handleOpenBookingModal} />

      {/* INTERACTIVE VIP RESERVATION MODAL */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialData={modalInitialData}
      />

    </main>
  );
};

export default Batchelor;
