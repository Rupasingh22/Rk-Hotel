import React, { useState } from 'react';
import {
  Waves,
  Sparkles,
  ShieldCheck,
  Sun,
  LifeBuoy,
  CheckCircle2,
  ArrowRight,
  Clock,
  Droplets
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyPools20 } from './familyImagesData';

const poolAttractions = [
  {
    id: 'splash-waterpark',
    title: 'Pirate Cove Splash Waterpark',
    tag: '🌊 4 High-Speed Water Slides',
    desc: 'Featuring 4 thrilling multi-flume water slides, water cannons, spray tunnels, and our iconic 500-liter giant tipping bucket that drenches the splash deck every 10 minutes with cheers of laughter.',
    features: [
      'Twin enclosed high-speed tube slides + 2 open body flumes',
      'Giant 500-liter tipping water barrel splash trigger',
      'Non-slip soft rubber aquatic impact flooring',
      'Certified Red Cross lifeguards on continuous duty'
    ]
  },
  {
    id: 'zero-entry-lagoon',
    title: 'Heated Zero-Entry Toddler Lagoon',
    tag: '👶 Safe for Infants & Toddlers',
    desc: 'Gently sloping, zero-depth entry replicating a gentle calm beach shore. Heated year-round to a soothing 31°C with mini bubble jets, shallow mushroom waterfalls, and complimentary life jackets in all sizes.',
    features: [
      'Gradual slope zero-entry depth starting at 0 cm up to 60 cm',
      'Gentle mushroom water fountains & floating splash toys',
      'Complimentary certified swim vests for toddlers (all sizes)',
      'Under-canopy UV-protected shaded wading zones'
    ]
  },
  {
    id: 'parent-cabanas',
    title: 'Parent VIP Shaded Poolside Cabanas',
    tag: '🍹 Relaxation with Clear Sightlines',
    desc: 'Relax in breezy poolside luxury while keeping an effortless eye on your children. Features plush daybeds, misting fans, complimentary ice cream trays for the kids, and craft tropical cocktails for parents.',
    features: [
      'Direct unobstructed panoramic sightlines of the splash zones',
      'Plush double daybeds with ceiling fans & USB charging',
      'Dedicated poolside waiter for food, smoothies & cocktails',
      'Chilled fruit skewer platter & iced towels on arrival'
    ]
  }
];

const FamilyPools = ({ onOpenBookingModal }) => {
  const [activeAttraction, setActiveAttraction] = useState(poolAttractions[0]);

  const handleBookCabana = (item) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Pool & Waterpark: ${item.title}`,
        category: 'family',
        specialRequests: `Reserved Waterpark & Pool Amenity: ${item.title}`
      });
    }
  };

  return (
    <section id="family-pools" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-teal-400/40 text-teal-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Waves className="w-3.5 h-3.5 text-teal-400" />
            <span>Family Waterpark, Splash Island & Pools</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Splashes of Laughter for Every Age
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            From twisting high-speed water flumes to gentle heated shallow lagoons where toddlers splash safely, discover a tropical aquatic wonderland.
          </p>
        </div>

        {/* Big Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-teal-500/20 min-h-[420px] lg:min-h-[500px]">
            <FamilyImageSlideshow
              images={familyPools20}
              interval={2000}
              alt="Family Waterpark and Heated Pools"
              showBadge={true}
              badgeText="🌊 4 Flumes & Zero-Entry Lagoon"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-400" />
                <span>Waterpark Open: 8:00 AM – 7:00 PM</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <LifeBuoy className="w-3.5 h-3.5 text-emerald-400" />
                <span>Certified Lifeguards on Duty</span>
              </span>
            </div>
          </div>

          {/* Attraction List / Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {poolAttractions.map((attr) => {
              const isSelected = activeAttraction.id === attr.id;
              return (
                <div
                  key={attr.id}
                  onClick={() => setActiveAttraction(attr)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900/90 border-teal-400/60 shadow-lg shadow-teal-500/10'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-teal-400">{attr.tag}</span>
                    <span className="text-[11px] text-stone-400">Included for Guests</span>
                  </div>

                  <h4 className="mt-1.5 text-base font-serif font-bold text-white">{attr.title}</h4>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{attr.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {attr.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookCabana(attr);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Family Poolside Daybed</span>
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

export default FamilyPools;
