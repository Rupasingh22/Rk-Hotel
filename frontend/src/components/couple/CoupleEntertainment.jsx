import React, { useState } from 'react';
import {
  Film,
  Music,
  Disc3,
  Gamepad2,
  Tv,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Heart,
  Volume2,
  Star
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesEntertainment20 } from './coupleImagesData';

const entertainmentOfferings = [
  {
    id: 'velvet-cinema',
    title: 'The Velvet Starlight Screening Room',
    category: 'Private Cinema Experience',
    badge: '🍿 Private Screening for 2',
    icon: <Film className="w-5 h-5 text-rose-400" />,
    desc: 'An intimate 12-seat private boutique cinema bookable exclusively for couples. Features plush velvet double daybeds, 4K laser projection, Dolby Atmos sound, gourmet warm truffle popcorn, and champagne service.',
    specs: [
      'Personal movie choice from 1,000+ film library or streaming logins',
      'Plush double velvet lounger with cashmere blankets',
      'Unlimited artisan sweet & savory popcorn + chocolate berries',
      'Champagne bucket with glassware & call button service'
    ]
  },
  {
    id: 'vinyl-lounge',
    title: 'Audiophile Vinyl & Cocktail Lounge',
    category: 'Music & Intimate Listening',
    badge: '🎵 Analog Warmth',
    icon: <Disc3 className="w-5 h-5 text-amber-400" />,
    desc: 'A moody, wood-paneled speakeasy lounge equipped with vintage McIntosh tube amplifiers, high-end turntables, and a library of 800+ vinyl records ranging from jazz classics to modern indie acoustics.',
    specs: [
      'Headphone listening stations with Sennheiser audiophile cans',
      'Cocktail pairing menu inspired by iconic music eras',
      'Evening live acoustic jazz musicians & pianist',
      'Private record-listening booths with leather armchairs'
    ]
  },
  {
    id: 'in-suite-leisure',
    title: 'In-Suite Media & Gaming Sanctuary',
    category: 'In-Room Technology & Games',
    badge: '🎮 High-Tech Fun',
    icon: <Gamepad2 className="w-5 h-5 text-purple-400" />,
    desc: 'Each suite comes equipped with cutting-edge entertainment: 75" 4K OLED screen, Bang & Olufsen spatial audio, Apple TV 4K, high-end board games collection, and PlayStation 5 gaming setups on request.',
    specs: [
      '75" 4K OLED TV with Netflix, Disney+, Prime pre-loaded',
      'B&O Bluetooth spatial soundbar with bedroom sync',
      'Curated couples board games: Scrabble Luxe, Codenames, Chess',
      'PS5 console with 2 wireless DualSense controllers on request'
    ]
  }
];

const CoupleEntertainment = ({ onOpenBookingModal }) => {
  const [activeItem, setActiveItem] = useState(entertainmentOfferings[0]);

  const handleBookEntertainment = (item) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Entertainment: ${item.title}`,
        category: 'couple',
        specialRequests: `Requested Entertainment Reservation: ${item.title}`
      });
    }
  };

  return (
    <section id="couple-entertainment" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Film className="w-3.5 h-3.5" />
            <span>Entertainment & In-Suite Recreation</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Magical Evenings & Playful Moments
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Whether you desire a private cinema screening for two, warm analog vinyl melodies, or playful gaming competitions in your suite, endless entertainment awaits.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-rose-500/20 min-h-[420px] lg:min-h-[500px]">
            <CoupleImageSlideshow
              images={couplesEntertainment20}
              interval={1900}
              alt="Couples Private Cinema & Entertainment"
              showBadge={true}
              badgeText="🎬 Private 4K Laser Cinema"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-rose-400" />
                <span>Dolby Atmos Spatial Audio</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                <span>Private VIP Sessions for Two</span>
              </span>
            </div>
          </div>

          {/* Offerings Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {entertainmentOfferings.map((item) => {
              const isSelected = activeItem.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-800/90 border-rose-400/60 shadow-lg shadow-rose-500/10'
                      : 'bg-stone-800/40 border-stone-800 hover:border-stone-700 hover:bg-stone-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <span className="text-xs font-semibold text-rose-400">{item.badge}</span>
                    </div>
                    <span className="text-xs text-stone-400">{item.category}</span>
                  </div>

                  <h4 className="mt-2 text-base font-serif font-bold text-white">{item.title}</h4>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-700/60 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{item.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {item.specs.map((spec, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookEntertainment(item);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Experience</span>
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

export default CoupleEntertainment;
