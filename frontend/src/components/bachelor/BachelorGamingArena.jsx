import React, { useState } from 'react';
import {
  Gamepad2,
  Trophy,
  Tv,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Flame,
  Award
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import {
  consoleArena20,
  simRacing20,
  billiardsClub20
} from './bachelorImagesData';

const gamingZones = [
  {
    id: 'console',
    title: 'PS5 Pro & Xbox Series X Esports Arena',
    hardware: '8x 65" LG C3 4K 144Hz OLEDs + Secretlab Titan Chairs',
    images: consoleArena20,
    desc: 'Compete in head-to-head multiplayer battles with ultra-low latency, pro controllers, and surround sound headsets.',
    topGames: ['EA FC 25', 'Call of Duty: Warzone', 'Tekken 8', 'NBA 2K25', 'Mortal Kombat 1']
  },
  {
    id: 'sim',
    title: 'Full-Motion VR & F1 Racing Cockpit',
    hardware: 'Fanatec Direct-Drive Wheel + Hydraulic Pedals + Valve Index VR',
    images: simRacing20,
    desc: 'Experience high-G turns and authentic force-feedback on laser-scanned international circuits like Monaco and Spa.',
    topGames: ['F1 24', 'Assetto Corsa Competizione', 'Gran Turismo 7', 'iRacing']
  },
  {
    id: 'billiards',
    title: 'Italian Slate Pool & Shuffleboard Club',
    hardware: 'Custom 9-Foot Tournament Slate Tables + Aramith Balls',
    images: billiardsClub20,
    desc: 'Enjoy a classic game of 8-ball or custom shuffleboard with draft beer served tableside by our taproom staff.',
    topGames: ['9-Ball Pool', '8-Ball Championship', 'Table Shuffleboard', 'Custom Poker Tables']
  }
];

const tournaments = [
  {
    day: 'Friday 07:00 PM',
    title: 'FIFA 25 Grand Cup (1v1 Knockout)',
    prize: '1st: Moët & Chandon Bottle + Free Penthouse Upgrade',
    game: 'EA FC 25'
  },
  {
    day: 'Saturday 08:00 PM',
    title: 'Warzone Squad Wars (4v4 Team Deathmatch)',
    prize: '1st: $300 Taproom Dining Credit + Custom Trophy',
    game: 'Call of Duty'
  },
  {
    day: 'Sunday 06:00 PM',
    title: '8-Ball Billiards Masters Championship',
    prize: '1st: Craft Beer Keg for Room + VIP Cabana Pass',
    game: 'Pool Tournament'
  }
];

const BachelorGamingArena = ({ onOpenBookingModal }) => {
  const [activeZone, setActiveZone] = useState(gamingZones[0]);

  return (
    <section id="gaming-arena" className="py-20 lg:py-28 bg-stone-950 text-white relative overflow-hidden">
      {/* Laser & Cyber ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Next-Gen Entertainment Zone</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Esports Arena, VR Racing & Billiards
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Unleash your competitive spirit in our state-of-the-art gaming arena featuring pro-tier hardware, full-motion simulators, and weekly hotel guest tournaments.
          </p>
        </div>

        {/* Gaming Zone Switcher Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {gamingZones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveZone(zone)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeZone.id === zone.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-900 text-stone-300 border border-stone-800 hover:border-stone-700'
              }`}
            >
              <span>{zone.title.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Zone Detail Showcase Card with 20-Photo Auto Slideshow */}
        <div className="mt-8 bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={activeZone.images}
                interval={1500}
                alt={activeZone.title}
                showBadge={true}
                badgeText="Esports Hardware"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-amber-300 font-semibold">
                  ⚡ {activeZone.hardware}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Tournament Ready Hardware</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  {activeZone.title}
                </h3>
                <p className="mt-3 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  {activeZone.desc}
                </p>

                {/* Popular Games list */}
                <div className="mt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                    Popular Available Titles / Setups:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeZone.topGames.map((game, gIdx) => (
                      <span
                        key={gIdx}
                        className="text-xs px-3 py-1 rounded-lg bg-stone-800 text-stone-200 border border-stone-700"
                      >
                        🎮 {game}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  Unlimited free play for in-house guests
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: `Gaming Station Reservation: ${activeZone.title}`,
                        ratePerNight: 0,
                        badge: 'Gaming Arena'
                      });
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Reserve Station</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Weekend Hotel Guest Tournament Schedule */}
        <div className="mt-14 bg-stone-900/80 rounded-3xl p-6 sm:p-8 border border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h4 className="font-serif text-xl font-bold text-white">
                Weekly Hotel Guest Championships
              </h4>
            </div>
            <span className="text-xs text-amber-400 font-medium">Free Entry • Real Luxury Prizes</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tournaments.map((t, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-stone-850 border border-stone-750 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">{t.day}</div>
                  <h5 className="font-serif text-base font-bold text-white mt-1">{t.title}</h5>
                  <div className="mt-3 text-xs text-stone-300 font-medium flex items-center gap-1.5 bg-stone-800/80 p-2 rounded-xl border border-stone-700">
                    <Award className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{t.prize}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-750">
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBookingModal) {
                        onOpenBookingModal({
                          roomTitle: `Tournament Entry: ${t.title}`,
                          ratePerNight: 0,
                          badge: 'Tournament Registration'
                        });
                      }
                    }}
                    className="w-full py-2 rounded-lg bg-stone-800 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Register Squad</span>
                    <ArrowRight className="w-3 h-3 text-amber-400" />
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

export default BachelorGamingArena;
