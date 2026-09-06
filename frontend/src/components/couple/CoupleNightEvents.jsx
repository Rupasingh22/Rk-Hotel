import React, { useState } from 'react';
import { Music, Heart, Star, CheckCircle2, ArrowRight, Sparkles, Moon, Wine } from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { romanticNight20 } from './coupleImagesData';

const nightEvents = [
  {
    id: 'candlelight',
    title: 'Rooftop Candlelight Soirée',
    subtitle: 'Every Friday & Saturday — 7 PM',
    vibe: 'Live Jazz · Rose Lanterns · Champagne',
    desc: 'Intimate rooftop soirée with live jazz saxophonist, floating rose lanterns across the pool, and a curated champagne menu overlooking the glittering coastline.',
    badge: '🌹 Most Romantic'
  },
  {
    id: 'salsa-night',
    title: 'Latin Salsa & Samba Night',
    subtitle: 'Every Thursday — 8 PM',
    vibe: 'Live Band · Dance Floor · Sangria Bar',
    desc: 'Spice up your evening at the poolside Latin dance fiesta with live salsa bands, professional dance instructors, fire shows, and iced sangria cocktail stations.',
    badge: '💃 Most Fun'
  },
  {
    id: 'starlight',
    title: 'Starlight Cinema & Wine Evening',
    subtitle: 'Every Wednesday & Sunday — 8:30 PM',
    vibe: 'Open-Air Film · Blankets · Curated Wines',
    desc: 'Snuggle under the stars in cushioned daybed pods watching curated romantic films on our outdoor 4K cinema screen, served with fine wines and artisan popcorn.',
    badge: '🎬 Most Cozy'
  }
];

const tablePackages = [
  {
    name: 'Romantic Couple Table',
    price: '$180 Min Spend',
    capacity: 'For 2',
    inclusions: ['1 Bottle of Prosecco or Rosé', 'Candlelit table with rose decor', 'Priority seating near stage']
  },
  {
    name: 'Lovers VIP Sunset Booth',
    price: '$320 Min Spend',
    capacity: 'For 2',
    inclusions: ['Veuve Clicquot Champagne + cocktails', 'Exclusive poolside private booth', 'Dedicated server & rose petals']
  },
  {
    name: 'Diamond Sky Table',
    price: '$580 Min Spend',
    capacity: 'For 2',
    inclusions: ['Dom Pérignon + premium spirits bar', 'Private terrace with city & ocean view', 'Personalized menu & violinist serenade']
  }
];

const CoupleNightEvents = ({ onOpenBookingModal }) => {
  const [activeEvent, setActiveEvent] = useState(nightEvents[0]);

  return (
    <section id="couple-nightlife" className="py-20 lg:py-28 bg-stone-950 text-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-pink-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Moon className="w-3.5 h-3.5" />
            <span>Romantic Night Experiences</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Evenings Made for Two
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            From candlelit rooftop jazz soirées to open-air cinema nights under the stars — every evening is crafted for romance, magic, and memories you'll cherish forever.
          </p>
        </div>

        {/* Event Switcher */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {nightEvents.map((evt) => (
            <button
              key={evt.id}
              type="button"
              onClick={() => setActiveEvent(evt)}
              className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
                activeEvent.id === evt.id
                  ? 'bg-rose-600/20 border-rose-400 shadow-xl shadow-rose-600/15 ring-2 ring-rose-400'
                  : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-stone-700'
              }`}
            >
              <span className="text-xs bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full font-semibold">{evt.badge}</span>
              <div className="font-serif text-lg font-bold text-white mt-2">{evt.title}</div>
              <div className="text-xs text-stone-400 mt-1">{evt.vibe}</div>
            </button>
          ))}
        </div>

        {/* Active Event Showcase */}
        <div className="mt-8 bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <CoupleImageSlideshow
                images={romanticNight20}
                interval={1600}
                alt={activeEvent.title}
                showBadge={true}
                badgeText={`${activeEvent.badge} — ${activeEvent.subtitle}`}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5 text-rose-400" />
                  <span>Live Entertainment</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Free for In-House Guests</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-rose-400 font-bold uppercase tracking-wider">{activeEvent.subtitle}</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">{activeEvent.title}</h3>
                <p className="mt-3 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">{activeEvent.desc}</p>
                <div className="mt-5 space-y-2 pt-4 border-t border-stone-800 text-xs text-stone-300">
                  {['Complimentary VIP wristbands at check-in', 'Private elevator access from couple floors', 'Rose petal path escort from suite to venue'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenBookingModal?.({ roomTitle: `Night Event: ${activeEvent.title}`, badge: 'Romantic Night Access' })}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Reserve Your Night Experience</span>
              </button>
            </div>
          </div>
        </div>

        {/* VIP Table Packages */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">VIP Table Packages & Upgrades</h4>
            <span className="text-xs text-rose-300 font-medium">Includes priority seating & romance setup</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tablePackages.map((pkg, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-stone-900 border border-stone-800 hover:border-rose-400/60 transition-all flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between">
                    <h5 className="font-serif text-lg font-bold text-white group-hover:text-rose-300 transition-colors">{pkg.name}</h5>
                    <span className="text-xs text-rose-300 font-bold bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-400/20">{pkg.capacity}</span>
                  </div>
                  <div className="font-serif text-2xl font-bold text-rose-400 mt-3">{pkg.price}</div>
                  <div className="mt-4 pt-4 border-t border-stone-800 space-y-2">
                    {pkg.inclusions.map((inc, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => onOpenBookingModal?.({ roomTitle: `Night Table: ${pkg.name}`, badge: 'VIP Night Package' })}
                    className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-rose-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Reserve Table</span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-400 group-hover:text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleNightEvents;

