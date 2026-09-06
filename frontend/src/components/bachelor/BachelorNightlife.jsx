import React, { useState } from 'react';
import {
  Music,
  Flame,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
  Wine,
  Users,
  Calendar,
  Volume2,
  Waves
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import {
  fridayNightlife20,
  saturdayBass20,
  sundaySunset20
} from './bachelorImagesData';

const partyEvents = [
  {
    id: 'friday',
    day: 'Every Friday',
    title: 'Neon Horizon & Deep Melodic House',
    timing: '08:00 PM – 02:00 AM',
    dj: 'DJ Marc Vance (Ibiza Resident)',
    vibe: 'Melodic Techno & Tropical Deep House',
    images: fridayNightlife20,
    desc: 'Immerse in neon-lit infinity pool waters while top international DJs spin deep melodic house under the stars.'
  },
  {
    id: 'saturday',
    day: 'Every Saturday',
    title: 'The Underground Bass & Afro-Beats Gala',
    timing: '09:00 PM – 03:30 AM',
    dj: 'Resident Trio + Special Guest Headliners',
    vibe: 'High-Energy Afro-House, Tech & Bass',
    images: saturdayBass20,
    desc: 'The resort’s most electric night featuring Funktion-One concert sound rigs, custom laser mapping, and nitrogen fog cannons.'
  },
  {
    id: 'sunday',
    day: 'Every Sunday',
    title: 'Sunset Chillout, Live BBQ & Acoustic Beats',
    timing: '04:00 PM – 10:30 PM',
    dj: 'Sunset Saxophonist + Live Chillout DJs',
    vibe: 'Laid-back Sunset House & Craft Beer',
    images: sundaySunset20,
    desc: 'Unwind by the rooftop edge with craft beer buckets, charcoal wagyu sliders, and golden hour coastal ocean vistas.'
  }
];

const cabanaTiers = [
  {
    name: 'Silver Pool Deck Cabana',
    capacity: 'Up to 4 Bros',
    price: '$250 Min Spend',
    inclusions: ['1x Premium Vodka or Gin Bottle', 'Mixers & Fresh Fruit Platter', 'Dedicated Cocktail Server']
  },
  {
    name: 'Gold DJ Stage VIP Booth',
    capacity: 'Up to 8 Bros',
    price: '$500 Min Spend',
    inclusions: ['2x Premium Spirits (Vodka / 12yr Scotch)', 'Midnight Truffle Pizza Platter', 'VIP Fast-Track & Meet the DJ']
  },
  {
    name: 'Diamond Jacuzzi Sky Villa',
    capacity: 'Up to 12 Bros',
    price: '$950 Min Spend',
    inclusions: ['Dom Pérignon Champagne + Macallan 18', 'Private Heated Jacuzzi on Stage', 'Private Butler & Unlimited Tap Beer']
  }
];

const BachelorNightlife = ({ onOpenBookingModal }) => {
  const [activeEvent, setActiveEvent] = useState(partyEvents[1]);

  const handleBookCabana = (tier) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Nightlife VIP Cabana: ${tier.name}`,
        ratePerNight: 0,
        badge: 'Rooftop VIP Access'
      });
    }
  };

  return (
    <section id="nightlife" className="py-20 lg:py-28 bg-stone-950 text-white relative overflow-hidden">
      {/* Laser / Neon Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>The Nexus Rooftop Club & Lounge</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            High-Octane Coastal Nightlife & Pool Parties
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Perched 14 floors high, experience zero-curfew rooftop euphoria with concert sound systems, signature flair mixologists, and world-class DJ residencies.
          </p>
        </div>

        {/* Weekly Event Lineup Switcher */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {partyEvents.map((evt) => (
            <button
              key={evt.id}
              type="button"
              onClick={() => setActiveEvent(evt)}
              className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
                activeEvent.id === evt.id
                  ? 'bg-amber-600/20 border-amber-400 shadow-xl shadow-amber-600/20 ring-2 ring-amber-400'
                  : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase tracking-wider mb-2">
                <span>{evt.day}</span>
                <span>{evt.timing}</span>
              </div>
              <div className="font-serif text-lg font-bold text-white mb-1">
                {evt.title}
              </div>
              <div className="text-xs text-stone-400">{evt.vibe}</div>
            </button>
          ))}
        </div>

        {/* Active Party Highlight Showcase with 20-Photo Auto Slideshow */}
        <div className="mt-8 bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            <div className="lg:col-span-7 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={activeEvent.images}
                interval={1500}
                alt={activeEvent.title}
                showBadge={true}
                badgeText={`🎧 Headliner: ${activeEvent.dj}`}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Funktion-One Sound Rig</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Free Entry For In-House Guests</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">{activeEvent.day} Party Protocol</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">{activeEvent.title}</h3>
                <p className="mt-3 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  {activeEvent.desc}
                </p>

                <div className="mt-5 space-y-2 pt-4 border-t border-stone-800 text-xs text-stone-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Complimentary VIP wristbands at check-in</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>24/7 elevator access directly from bachelor floors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Zero curfew — party until the sun rises over the sea</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (onOpenBookingModal) {
                    onOpenBookingModal({
                      roomTitle: `VIP Party Access: ${activeEvent.title}`,
                      ratePerNight: 0,
                      badge: 'Nightlife Guestlist'
                    });
                  }
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Music className="w-4 h-4" />
                <span>Join Guestlist / Reserve Entry</span>
              </button>
            </div>

          </div>
        </div>

        {/* VIP Cabana & Bottle Service Tier Cards */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
              VIP Bottle Service & Cabana Upgrades
            </h4>
            <span className="text-xs text-amber-400 font-medium">Includes priority seating & bottle parade</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cabanaTiers.map((tier, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-900 border border-stone-800 hover:border-amber-500/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h5 className="font-serif text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                      {tier.name}
                    </h5>
                    <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      {tier.capacity}
                    </span>
                  </div>

                  <div className="font-serif text-2xl font-bold text-amber-400 mt-3">
                    {tier.price}
                  </div>

                  <div className="mt-4 pt-4 border-t border-stone-800 space-y-2">
                    {tier.inclusions.map((inc, iIdx) => (
                      <div key={iIdx} className="flex items-center gap-2 text-xs text-stone-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => handleBookCabana(tier)}
                    className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Reserve Cabana</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:text-white" />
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

export default BachelorNightlife;
