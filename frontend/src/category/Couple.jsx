import React, { useState } from 'react';
import CoupleHero from '../components/couple/CoupleHero';
import CoupleRoomsGrid from '../components/couple/CoupleRoomsGrid';
import CoupleNightEvents from '../components/couple/CoupleNightEvents';
import CoupleFineDining from '../components/couple/CoupleFineDining';
import CoupleCafe from '../components/couple/CoupleCafe';
import CoupleSpa from '../components/couple/CoupleSpa';
import CouplePool from '../components/couple/CouplePool';
import CoupleAdventures from '../components/couple/CoupleAdventures';
import CoupleEntertainment from '../components/couple/CoupleEntertainment';
import CoupleWorkspace from '../components/couple/CoupleWorkspace';
import CoupleReviews from '../components/couple/CoupleReviews';
import CoupleFaq from '../components/couple/CoupleFaq';
import BookingModal from '../components/home/BookingModal';

const Couple = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData({
      category: 'couple',
      ...data
    });
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setModalInitialData({});
  };

  return (
    <main className="bg-stone-950 text-stone-100 selection:bg-rose-500 selection:text-white min-h-screen">
      {/* SECTION 1: HERO & CINEMATIC ROMANTIC SANCTUARIES */}
      <CoupleHero onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 2: LUXURY ROMANTIC SUITES, JACUZZI ROOMS & SKY VILLAS */}
      <CoupleRoomsGrid onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 3: ROOFTOP CANDLELIGHT SOIRÉES, NIGHT PARTIES & STARLIGHT CINEMA */}
      <CoupleNightEvents onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 4: CANDLELIT OCEANVIEW FINE DINING, SUNSET BARS & IN-SUITE BUTLER DINNER */}
      <CoupleFineDining onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 5: ARTISAN CAFÉ, MORNING SHARING BOARDS & BREAKFAST-IN-BED */}
      <CoupleCafe onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 6: COUPLES SPA RETREAT, HYDROTHERAPY & AROMATHERAPY SOAKS */}
      <CoupleSpa onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 7: PRIVATE HEATED POOLS, SUNSET CABANAS & FLOATING CHAMPAGNE BREAKFAST */}
      <CouplePool onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 8: COUPLES RECREATIONAL ACTIVITIES, WATERSPORTS & CATAMARAN CRUISES */}
      <CoupleAdventures onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 9: VELVET CINEMA SCREENING, VINYL AUDIOPHILE LOUNGE & IN-SUITE GAMING */}
      <CoupleEntertainment onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 10: 1 GBPS CO-WORKING LOUNGE & QUIET WORKCATION DOUBLE PODS */}
      <CoupleWorkspace onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 11: VERIFIED COUPLE STORIES, HONEYMOON MEMORIES & WALL OF LOVE */}
      <CoupleReviews />

      {/* SECTION 12: 24/7 ROMANCE CONCIERGE, PROPOSAL PLANNING & FAQ */}
      <CoupleFaq onOpenBookingModal={handleOpenBookingModal} />

      {/* INTERACTIVE VIP BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialData={modalInitialData}
      />
    </main>
  );
};

export default Couple;
