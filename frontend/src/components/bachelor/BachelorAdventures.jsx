import React, { useState } from 'react';
import {
  Waves,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
  Anchor,
  Flame,
  ShieldCheck,
  Zap,
  Gauge
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import {
  jetskiSafari20,
  seabobDive20,
  wakeboardBoat20,
  sportFishing20
} from './bachelorImagesData';

const adventures = [
  {
    id: 'jetski',
    title: 'Sea-Doo 300HP Jet Ski Safari & Wave Jumping',
    intensity: 'High Adrenaline',
    duration: '60 Mins Safari',
    price: '$120 / Jet Ski',
    images: jetskiSafari20,
    desc: 'Hit speeds up to 70 MPH across open coastal waves with our certified instructors. Includes 4K GoPro recording of your stunts and jumps.',
    highlights: [
      'Top-of-the-line 300HP Sea-Doo RXT-X supercharged crafts',
      'Ultra-HD 4K footage and aerial drone action shots',
      'Full wetsuit, impact vest and waterproof radios included'
    ]
  },
  {
    id: 'seabob',
    title: 'Seabob F5 SR Underwater Jet Scooter Dive',
    intensity: 'Smooth Thrill',
    duration: '45 Mins Session',
    price: '$95 / Session',
    images: seabobDive20,
    desc: 'Glide like a dolphin through coral reef sanctuaries. Dive down to 12 meters with zero effort using zero-emission high-tech watercraft.',
    highlights: [
      'Seabob F5 SR with dual front-facing 1080p cameras',
      'PADI Master Diver guide escort for all dives',
      'Snorkeling mask and quick-drying rashguard provided'
    ]
  },
  {
    id: 'wakeboard',
    title: 'Twin-Engine Speedboat Wakeboard & Tube Run',
    intensity: 'Extreme Fun',
    duration: '90 Mins Charter',
    price: '$280 / Group (Up to 6)',
    images: wakeboardBoat20,
    desc: 'Carve the calm waters of the bay on pro Hyperlite wakeboards or hold on tight to 4-person extreme towing tubes behind our 450HP Malibu Wakesetter.',
    highlights: [
      'Pro coach on board to teach jumps and 360-spins',
      'Stocked beer cooler with local IPAs and cold seltzers',
      'Rockford Fosgate Bluetooth tower sound system on boat'
    ]
  },
  {
    id: 'fishing',
    title: 'Deep-Sea Sport Fishing & Beach Bonfire BBQ',
    intensity: 'Coastal Adventure',
    duration: '3.5 Hours Expedition',
    price: '$380 / Group (Up to 6)',
    images: sportFishing20,
    desc: 'Troll for Yellowfin Tuna, Barracuda, and Kingfish in deep offshore waters, then land on our private cove where our chefs grill your catch over open coals.',
    highlights: [
      'Shimano Tiagra gold tournament big game rods & tackle',
      'Private beach campfire setup with charcoal grills & beers',
      'Master fisherman captain with 20+ years coastal knowledge'
    ]
  }
];

const BachelorAdventures = ({ onOpenBookingModal }) => {
  const [activeAdv, setActiveAdv] = useState(adventures[0]);

  return (
    <section id="adventures" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Waves className="w-3.5 h-3.5 text-amber-700" />
            <span>Adrenaline & Ocean Action</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            High-Adrenaline Watersports & Expeditions
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            From 70 MPH supercharged jet skis to underwater Seabob diving and deep-sea sport fishing, make your bachelor trip unforgettable.
          </p>
        </div>

        {/* Adventure Navigation Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {adventures.map((adv) => (
            <button
              key={adv.id}
              type="button"
              onClick={() => setActiveAdv(adv)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeAdv.id === adv.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{adv.title.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Adventure Card with 20-Photo Auto Slideshow */}
        <div className="mt-10 bg-stone-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-stone-800 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={activeAdv.images}
                interval={1500}
                alt={activeAdv.title}
                showBadge={true}
                badgeText={`⚡ ${activeAdv.intensity}`}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{activeAdv.duration}</span>
                </div>
                <div className="font-serif font-bold text-amber-300 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  {activeAdv.price}
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {activeAdv.title}
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  {activeAdv.desc}
                </p>

                {/* Highlights */}
                <div className="mt-6 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                    Adventure Package Inclusions:
                  </div>
                  {activeAdv.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  🛡️ Certified rescue boat on standby for all tours
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: `Watersport Adventure: ${activeAdv.title}`,
                        ratePerNight: 0,
                        badge: activeAdv.intensity
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>Book This Adventure</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorAdventures;
