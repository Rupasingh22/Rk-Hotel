import React, { useState } from 'react';
import {
  Compass,
  Sailboat,
  Fish,
  Anchor,
  CheckCircle2,
  ArrowRight,
  Clock,
  Sparkles,
  Camera,
  Heart
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyAdventures20 } from './familyImagesData';

const familyTours = [
  {
    id: 'glass-bottom-boat',
    title: 'Glass-Bottom Boat Coral & Dolphin Cruise',
    tag: '🐬 Perfect for All Ages & Grandparents',
    duration: '2.5 Hours',
    price: '$65 / Adult ($30 / Child)',
    desc: 'Glide over vibrant coral reefs in our custom-built 36-foot catamaran with large transparent glass viewing panels. Spot green sea turtles, clownfish, and playful wild dolphin pods without having to swim.',
    features: [
      'Giant ultra-clear underwater viewing glass floor',
      'Accompanied by certified Marine Biologist guide',
      'Wild dolphin pod tracking in protected coastal lagoon',
      'Tropical fruit refreshments & sun hats provided on board'
    ]
  },
  {
    id: 'family-kayak',
    title: 'Sheltered Cove Triple & Double Kayak Safari',
    tag: '🛶 Active Family Adventure',
    duration: '2.0 Hours',
    price: '$45 / Kayak',
    desc: 'Paddle tandem or triple family kayaks through flat, calm turquoise bays protected from ocean swells. Explore hidden sea caves, spot coastal birds, and stop on a secluded sandbank for a fruit picnic.',
    features: [
      'Stable wide-body sit-on-top family kayaks (2 adults + 1 child)',
      'Complimentary dry bags, waterproof phone pouches & vests',
      'Shallow calm water route with zero strong currents',
      'Support motorized safety boat follows at all times'
    ]
  },
  {
    id: 'nature-trail',
    title: 'Guided Coastal Mangrove & Wildlife Trail',
    tag: '🌿 Educational & Fun Eco Walk',
    duration: '1.5 Hours',
    price: 'Complimentary for Guests',
    desc: 'An easy, stroller-friendly wooden boardwalk nature walk winding through coastal mangrove reserves. Children are given junior explorer kits with magnifying glasses and bird spotting checklists.',
    features: [
      '100% stroller-friendly wooden boardwalk path',
      'Junior explorer kit with binoculars & wildlife passport',
      'Spot exotic butterflies, fiddler crabs, and coastal herons',
      'Certified naturalist guide leading the expedition'
    ]
  }
];

const FamilyAdventures = ({ onOpenBookingModal }) => {
  const [activeTour, setActiveTour] = useState(familyTours[0]);

  const handleBookTour = (tour) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Family Adventure: ${tour.title}`,
        category: 'family',
        specialRequests: `Reserved Family Adventure: ${tour.title} (${tour.duration})`
      });
    }
  };

  return (
    <section id="family-adventures" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-teal-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>Multi-Gen Family Outdoor Adventures</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Shared Expeditions, Lifetime Memories
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Experiences designed so toddlers, parents, and grandparents can comfortably explore nature, witness marine wonders, and bond together.
          </p>
        </div>

        {/* Big Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 min-h-[420px] lg:min-h-[500px]">
            <FamilyImageSlideshow
              images={familyAdventures20}
              interval={2000}
              alt="Multi-Gen Family Outdoor Adventures"
              showBadge={true}
              badgeText="🐬 Ocean & Nature Safaris"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-emerald-400" />
                <span>Family Group Photos Included</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Anchor className="w-3.5 h-3.5 text-teal-400" />
                <span>Licensed Maritime Coastguard Crew</span>
              </span>
            </div>
          </div>

          {/* Tour Selection List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {familyTours.map((tour) => {
              const isSelected = activeTour.id === tour.id;
              return (
                <div
                  key={tour.id}
                  onClick={() => setActiveTour(tour)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900/90 border-emerald-400/60 shadow-lg shadow-emerald-500/10'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-400">{tour.tag}</span>
                    <span className="text-xs font-bold text-white bg-stone-800 px-2.5 py-0.5 rounded-full">
                      {tour.price}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-base font-serif font-bold text-white">{tour.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-stone-400 mt-1">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    <span>{tour.duration}</span>
                  </div>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{tour.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {tour.features.map((f, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookTour(tour);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Family Safari Passes</span>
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

export default FamilyAdventures;
