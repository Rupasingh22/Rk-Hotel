import React, { useState } from 'react';
import {
  Waves,
  Heart,
  Sun,
  Moon,
  Wine,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Compass
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesPool20 } from './coupleImagesData';

const poolExperiences = [
  {
    id: 'floating-breakfast',
    title: 'Signature Floating Champagne Breakfast',
    subtitle: 'Morning Bliss Served Directly in Your Private Pool',
    timing: '7:30 AM – 10:30 AM Daily',
    price: '$95 / Couple',
    badge: '🥂 Iconic Experience',
    desc: 'Indulge in a hand-crafted woven floating tray loaded with French croissants, exotic tropical fruits, avocado tartine, poached eggs, fresh pressed juices, and a chilled bottle of French prosecco or champagne.',
    features: [
      'Heart-shaped artisan floating wooden tray',
      'Fresh tropical fruit carvings & Belgian pastries',
      'Eggs Benedict or avocado toast with smoked salmon',
      'Prosecco or fresh Valencia orange mimosa'
    ]
  },
  {
    id: 'cliffside-cabana',
    title: 'Cliffside Sunset Daybed & Cabana',
    subtitle: 'Private Shaded Sanctuary with Ocean Breeze',
    timing: '1:00 PM – 8:00 PM Daily',
    price: '$140 Min Spend / Couple',
    badge: '🌅 Golden Hour Sanctuary',
    desc: 'Reserve a plush king-sized daybed encased in billowing white linen drapes on the ocean-facing sun deck. Includes dedicated butler service, fresh coconut waters, and sunset craft cocktails.',
    features: [
      'Guaranteed front-row infinity pool & ocean view',
      'Plush oversized daybed with bolster cushions',
      'Chilled evian facial mists & fresh towel service',
      'Couples mezze platter & signature sunset cocktails'
    ]
  },
  {
    id: 'moonlight-plunge',
    title: 'Moonlit Starlight Infinity Dip',
    subtitle: 'Heated Underwater Fiber-Optic Constellations',
    timing: '8:00 PM – Midnight',
    price: 'Complimentary for Guests',
    badge: '✨ Romantic Evening',
    desc: 'As the sun dips below the horizon, our infinity pool transforms with thousands of fiber-optic lights illuminating the water like a night sky, complemented by poolside acoustic melodies.',
    features: [
      'Heated 32°C year-round ambient water',
      'Underwater acoustic soundscape system',
      'Poolside fire pits & cashmere blankets',
      'Signature midnight warm spiced rum & hot toddies'
    ]
  }
];

const poolHighlights = [
  {
    icon: <Waves className="w-5 h-5 text-rose-400" />,
    title: 'Triple-Tier Heated Infinity Pools',
    desc: 'Cascading temperature-controlled pools blending into the horizon.'
  },
  {
    icon: <Sun className="w-5 h-5 text-rose-400" />,
    title: 'Adults-Only Quiet Zone',
    desc: 'Peaceful, whisper-quiet atmosphere preserved purely for couples.'
  },
  {
    icon: <Wine className="w-5 h-5 text-rose-400" />,
    title: 'Swim-Up Sunken Cocktail Bar',
    desc: 'Sip crafted botanical cocktails without ever leaving the soothing water.'
  },
  {
    icon: <Moon className="w-5 h-5 text-rose-400" />,
    title: 'Constellation Fiber-Optic Lights',
    desc: 'Magical underwater illumination recreating star constellations.'
  }
];

const CouplePool = ({ onOpenBookingModal }) => {
  const [activeExp, setActiveExp] = useState(poolExperiences[0]);

  const handleBookExperience = (exp) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Pool Experience: ${exp.title}`,
        category: 'couple',
        specialRequests: `Requested Pool Experience: ${exp.title} (${exp.timing} - ${exp.price})`
      });
    }
  };

  return (
    <section id="couple-pool" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-10 left-1/3 w-[600px] h-[600px] bg-sky-500/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-rose-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Waves className="w-3.5 h-3.5" />
            <span>Private Pools & Infinity Decks</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Endless Horizons, Designed for Two
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            From floating sunrise champagne platters to starlight midnight swims, immerse yourself in our adults-only infinity waters overlooking the sea.
          </p>
        </div>

        {/* Big Showcase: Slideshow + Experience Tabs */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-sky-500/20 min-h-[420px] lg:min-h-[520px]">
            <CoupleImageSlideshow
              images={couplesPool20}
              interval={2000}
              alt="Couples Infinity Pool & Sunken Bar"
              showBadge={true}
              badgeText="🌊 Heated Infinity Deck"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>Open 6:30 AM – Midnight Daily</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Heated to 30°C - 32°C</span>
              </span>
            </div>
          </div>

          {/* Experience Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {poolExperiences.map((exp) => {
                const isActive = activeExp.id === exp.id;
                return (
                  <div
                    key={exp.id}
                    onClick={() => setActiveExp(exp)}
                    className={`p-5 rounded-2xl transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-stone-800/90 border-sky-400/60 shadow-lg shadow-sky-500/10'
                        : 'bg-stone-800/40 border-stone-800 hover:border-stone-700 hover:bg-stone-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-rose-300">{exp.badge}</span>
                      <span className="text-xs font-bold text-sky-300">{exp.price}</span>
                    </div>
                    <h4 className="mt-1 text-base font-serif font-bold text-white">{exp.title}</h4>
                    <p className="text-xs text-stone-400">{exp.subtitle}</p>

                    {isActive && (
                      <div className="mt-3 pt-3 border-t border-stone-700/60 space-y-2">
                        <p className="text-xs text-stone-300 leading-relaxed">{exp.desc}</p>
                        <div className="space-y-1.5 pt-1">
                          {exp.features.map((feat, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                              <CheckCircle2 className="w-3 h-3 text-sky-400 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookExperience(exp);
                          }}
                          className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-rose-500 hover:from-sky-600 hover:to-rose-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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

            {/* Quick pool perks */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {poolHighlights.slice(0, 2).map((h, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-stone-800/40 border border-stone-800">
                  <div className="flex items-center gap-2">
                    {h.icon}
                    <span className="text-xs font-semibold text-white">{h.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CouplePool;
