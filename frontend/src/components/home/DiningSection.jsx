import React from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Sparkles,
  Wine,
  Clock,
  Award,
  ChevronRight,
  Flame
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { diningGrill20, diningTerrace20, diningBar20 } from './homeImagesData';

const restaurants = [
  {
    name: 'The Golden Spices',
    cuisine: 'Royal Indian & Mughal Fine Dining',
    time: '12:30 PM - 11:30 PM',
    rating: '4.95 ⭐',
    images: diningGrill20,
    description: 'Authentic royal recipes passed down through generations, cooked in copper handis with rare saffron and spices.',
    badge: 'Award of Excellence 2026'
  },
  {
    name: 'Azure Ocean Deck',
    cuisine: 'Mediterranean & Fresh Seafood Grill',
    time: '6:00 PM - 1:00 AM',
    rating: '4.98 ⭐',
    images: diningTerrace20,
    description: 'Alfresco dining directly over the ocean waves featuring live seafood grills, fresh oysters, and artisanal cocktails.',
    badge: 'Romantic Sunset Dining'
  },
  {
    name: 'The Royal Cellar & Lounge',
    cuisine: 'Vintage Wines, Tapas & Cocktails',
    time: '4:00 PM - 2:00 AM',
    rating: '4.90 ⭐',
    images: diningBar20,
    description: 'Over 600 international vintage wines curated by master sommeliers, paired with artisanal cheese and live jazz.',
    badge: 'Master Sommelier'
  }
];

const DiningSection = ({ onOpenBookingModal }) => {
  return (
    <section id="dining" className="py-20 lg:py-28 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5 text-amber-700" />
              <span>Epicurean Journeys</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
              Signature Dining & Culinary Artistry
            </h2>
            <p className="mt-4 text-stone-600 text-base sm:text-lg">
              Indulge in gastronomic perfection crafted by Michelin-trained master chefs, paired with panoramic ocean views and bespoke vintage cellars.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBookingModal?.({ type: 'table_reservation' })}
            className="self-start md:self-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Reserve A Table</span>
          </button>
        </div>

        {/* RESTAURANT CARDS */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {restaurants.map((rest, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-md hover:shadow-2xl hover:border-amber-400 transition-all duration-300 flex flex-col group"
            >
              {/* 20-photo slideshow replacing single image */}
              <div className="relative h-60 overflow-hidden">
                <HomeImageSlideshow
                  images={rest.images}
                  interval={3200 + idx * 300}
                  alt={rest.name}
                  aspectRatioClass="h-full w-full"
                  overlayGradient="from-stone-950/70 via-transparent to-transparent"
                  showCounter={true}
                  showDots={true}
                  showControls={true}
                  showBadge={false}
                />

                {/* Badge */}
                <span className="absolute top-4 left-4 z-40 bg-amber-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                  {rest.badge}
                </span>

                {/* Rating */}
                <span className="absolute bottom-4 right-4 z-40 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-stone-900">
                  {rest.rating}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    {rest.cuisine}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                    {rest.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {rest.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>{rest.time}</span>
                  </div>
                  <button
                    onClick={() => onOpenBookingModal?.({ type: 'table_reservation', restaurant: rest.name })}
                    className="font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1"
                  >
                    <span>Book Table</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default DiningSection;
