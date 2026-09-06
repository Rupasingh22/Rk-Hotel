import React, { useState } from 'react';
import {
  Compass,
  Heart,
  Anchor,
  Sailboat,
  Fish,
  Bike,
  Camera,
  CheckCircle2,
  ArrowRight,
  Clock,
  Sparkles,
  MapPin
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesAdventure20 } from './coupleImagesData';

const adventureTours = [
  {
    id: 'sunset-catamaran',
    title: 'Private Sunset Catamaran Charter',
    category: 'Sailing & Ocean Cruising',
    duration: '3.5 Hours',
    price: '$380 / Couple',
    rating: '5.0 (148 reviews)',
    badge: '⛵ Unforgettable Milestone',
    desc: 'Set sail on a private 42-foot luxury catamaran as the sun dips below the horizon. Enjoy unlimited chilled prosecco, an artisan charcuterie board, and acoustic island tunes with a private captain.',
    highlights: [
      'Exclusive private catamaran with personal captain & steward',
      'Unlimited champagne, craft cocktails & artisan canapés',
      'Dolphin pod watching & sunset swim stop in crystal lagoon',
      'Professional couple photography package included'
    ]
  },
  {
    id: 'reef-snorkeling',
    title: 'Couples Coral Reef & Turtle Safari',
    category: 'Marine Watersports',
    duration: '2.5 Hours',
    price: '$160 / Couple',
    rating: '4.9 (210 reviews)',
    badge: '🐢 Marine Discovery',
    desc: 'Guided snorkeling adventure across vibrant protected coral reefs. Swim alongside sea turtles, rays, and tropical schools of fish with high-end anti-fog gear and GoPro footage taken by your marine guide.',
    highlights: [
      'Private certified marine biologist guide for two',
      'Top-tier Cressi mask, snorkel & hydrodynamic fins',
      'Complimentary HD 4K GoPro video & photo souvenir pack',
      'Tropical fruit refreshments & warm herbal teas on boat'
    ]
  },
  {
    id: 'tandem-kayaking',
    title: 'Double Kayaking & Secret Cove Picnic',
    category: 'Eco Adventure & Beach Picnic',
    duration: '3.0 Hours',
    price: '$130 / Couple',
    rating: '4.8 (94 reviews)',
    badge: '🛶 Secluded Romance',
    desc: 'Paddle a lightweight double sea kayak along turquoise sea cliffs to reach an otherwise inaccessible hidden sandy cove, where a gourmet bohemian beach picnic awaits you.',
    highlights: [
      'Stable tandem sea kayak with dry bags & life jackets',
      'Pre-set boho beach picnic: fruits, cheeses, baguettes & wine',
      '1.5 hours of complete private beach seclusion',
      'Scenic cliffside photo stop'
    ]
  },
  {
    id: 'vintage-ebikes',
    title: 'Coastal Trail Tandem E-Bikes',
    category: 'Land Exploration & Vineyard Tour',
    duration: '4.0 Hours',
    price: '$110 / Couple',
    rating: '4.9 (132 reviews)',
    badge: '🚲 Charming Trail',
    desc: 'Cruise effortlessly along scenic ocean cliff paths on vintage-style electric tandem bikes, stopping at an organic local vineyard for wine tasting and artisan cheese pairings.',
    highlights: [
      'Italian design tandem e-bike with 80km battery range',
      'Pre-programmed GPS with curated scenic romantic viewpoints',
      'Included wine tasting pass for two at Heritage Vineyard',
      'Insulated picnic basket with artisan snacks'
    ]
  }
];

const CoupleAdventures = ({ onOpenBookingModal }) => {
  const [activeTour, setActiveTour] = useState(adventureTours[0]);

  const handleBookTour = (tour) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Adventure: ${tour.title}`,
        category: 'couple',
        specialRequests: `Requested Couple Adventure: ${tour.title} (${tour.duration} - ${tour.price})`
      });
    }
  };

  return (
    <section id="couple-adventures" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Compass className="w-3.5 h-3.5" />
            <span>Recreational Activities & Watersports</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Adventures to Bond & Thrill Together
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Create exhilarating shared memories on open seas, secret coves, and scenic coastal trails with experiences thoughtfully tailored for two.
          </p>
        </div>

        {/* Big Interactive Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-rose-500/20 min-h-[420px] lg:min-h-[500px]">
            <CoupleImageSlideshow
              images={couplesAdventure20}
              interval={2100}
              alt="Couples Watersports & Coastal Expeditions"
              showBadge={true}
              badgeText="🌊 Ocean & Coastal Thrills"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-rose-400" />
                <span>GoPro & Drone Footage Available</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Anchor className="w-3.5 h-3.5 text-sky-400" />
                <span>Licensed Maritime Skippers</span>
              </span>
            </div>
          </div>

          {/* Tour Details Accordion / List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {adventureTours.map((tour) => {
              const isSelected = activeTour.id === tour.id;
              return (
                <div
                  key={tour.id}
                  onClick={() => setActiveTour(tour)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900/90 border-rose-400/60 shadow-lg shadow-rose-500/10'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-rose-400">{tour.badge}</span>
                    <span className="text-xs font-bold text-white bg-stone-800 px-2.5 py-1 rounded-full">{tour.price}</span>
                  </div>

                  <h4 className="mt-1.5 text-base font-serif font-bold text-white">{tour.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-stone-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-rose-400" />
                      {tour.duration}
                    </span>
                    <span>•</span>
                    <span>{tour.category}</span>
                  </div>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{tour.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {tour.highlights.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookTour(tour);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Adventure</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleAdventures;
