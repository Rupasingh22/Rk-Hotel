import React, { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import CategorySection from '../components/home/CategorySection';
import AmenitiesSection from '../components/home/AmenitiesSection';
import DiningSection from '../components/home/DiningSection';
import PricingCalculator from '../components/home/PricingCalculator';
import RoomPricingComparison from '../components/home/RoomPricingComparison';
import OffersSection from '../components/home/OffersSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import LocationSection from '../components/home/LocationSection';
import FaqSection from '../components/home/FaqSection';
import BookingModal from '../components/home/BookingModal';

const Index = () => {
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

  return (
    <div className="bg-stone-50 text-stone-800 selection:bg-amber-500 selection:text-white">
      {/* SECTION 1: HERO & FLOATING AVAILABILITY SEARCH */}
      <HeroSection onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 2: ABOUT RK-HOTEL HERITAGE & KEY STATS */}
      <AboutSection />

      {/* SECTION 3: CURATED ROOM CATEGORIES (BACHELORS, COUPLES, FAMILIES) */}
      <CategorySection onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 4: 360° LUXURY AMENITIES & FACILITIES */}
      <AmenitiesSection />

      {/* SECTION 5: SIGNATURE FINE DINING & CULINARY EXPERIENCES */}
      <DiningSection onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 6: INTERACTIVE LIVE STAY COST ESTIMATOR */}
      <PricingCalculator onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 7: DETAILED PRICING & CATEGORY COMPARISON MATRIX (COUPLE, BACHELOR, FAMILY) */}
      <RoomPricingComparison onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 8: SPECIAL OFFERS & SEASONAL PACKAGES */}
      <OffersSection onOpenBookingModal={handleOpenBookingModal} />

      {/* SECTION 8: VERIFIED VIP GUEST TESTIMONIALS */}
      <TestimonialsSection />

      {/* SECTION 9: PRIME LOCATION & AREA HIGHLIGHTS */}
      <LocationSection />

      {/* SECTION 10: FAQ & 24/7 VIP CONCIERGE ASSISTANCE */}
      <FaqSection />

      {/* INTERACTIVE BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        initialData={modalInitialData}
      />
    </div>
  );
};

export default Index;
