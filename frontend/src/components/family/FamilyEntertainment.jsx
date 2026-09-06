import React, { useState } from 'react';
import {
  Gamepad2,
  Sparkles,
  Trophy,
  Tv,
  Users,
  CheckCircle2,
  ArrowRight,
  Disc3,
  Dices,
  Clock
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyEntertainment20 } from './familyImagesData';

const entertainmentOptions = [
  {
    id: 'glow-bowling',
    title: '8-Lane Cosmic Glow Bowling Alley',
    tag: '🎳 Family Friendly Fun',
    desc: 'Luminescent blacklight boutique bowling alley featuring lightweight balls, automatic pop-up gutter bumpers for little children, digital scorekeeping, and a lively retro diner snack bar.',
    highlights: [
      '8 championship synthetic lanes with cosmic neon lighting',
      'Automatic child-friendly pop-up bumpers on every lane',
      'Custom bowling shoe rentals included for all family sizes',
      'Laneside diner serving sliders, loaded nachos & milkshakes'
    ]
  },
  {
    id: 'esports-lounge',
    title: 'Next-Gen PS5 & Nintendo Switch Arena',
    tag: '🎮 Teen & Sibling Rivalries',
    desc: 'State-of-the-art gaming stations featuring 4K 144Hz monitors, PlayStation 5 consoles, and 4-player Nintendo Switch tournament pods loaded with Mario Kart 8, Super Smash Bros, and EA FC 26.',
    highlights: [
      '12 individual 4K high-refresh gaming pods with wireless headsets',
      '4-player couch co-op Nintendo Switch party battle stations',
      'Weekly family tournament nights with resort prize trophies',
      'Comfortable Secretlab ergonomic gaming chairs'
    ]
  },
  {
    id: 'vr-arcade',
    title: 'VR Motion Simulators & Classic Arcade',
    tag: '🕹️ Retro & Future Combined',
    desc: 'Step into the metaverse with full-motion 6-DOF VR rollercoasters, space flight simulators, and classic arcade favorites including twin air hockey tables, NBA hoops, and vintage pinball.',
    highlights: [
      'Full-motion VR rollercoaster simulator with wind effect fans',
      'Twin air hockey, basketball shootout & Pac-Man battle royale',
      'Tokenless RFID smart tap wristband card system',
      'Ticket redemption prize counter packed with cool toys & souvenirs'
    ]
  }
];

const FamilyEntertainment = ({ onOpenBookingModal }) => {
  const [activeOpt, setActiveOpt] = useState(entertainmentOptions[0]);

  const handleBookEntertainment = (item) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Family Entertainment: ${item.title}`,
        category: 'family',
        specialRequests: `Reserved Entertainment Experience: ${item.title}`
      });
    }
  };

  return (
    <section id="family-entertainment" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-teal-400/40 text-teal-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Gamepad2 className="w-3.5 h-3.5 text-teal-400" />
            <span>Teen Gaming Arena, VR & Family Bowling</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            High-Score Thrills & Unstoppable Smiles
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            From strikes on the cosmic glow bowling lanes to thrilling Mario Kart tournaments and motion VR rides, endless amusement awaits kids, teens, and young-at-heart parents.
          </p>
        </div>

        {/* Big Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-teal-500/20 min-h-[420px] lg:min-h-[500px]">
            <FamilyImageSlideshow
              images={familyEntertainment20}
              interval={1800}
              alt="Family Gaming Arena and Bowling"
              showBadge={true}
              badgeText="🎮 Open to Kids & Teens"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-400" />
                <span>Open 10:00 AM – 11:00 PM Daily</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>Daily Prizes & Family Tournaments</span>
              </span>
            </div>
          </div>

          {/* Option Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {entertainmentOptions.map((item) => {
              const isSelected = activeOpt.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveOpt(item)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900/90 border-teal-400/60 shadow-lg shadow-teal-500/10'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-teal-400">{item.tag}</span>
                    <span className="text-[11px] text-stone-400">Included Resort Perks</span>
                  </div>

                  <h4 className="mt-1 text-base font-serif font-bold text-white">{item.title}</h4>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{item.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {item.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookEntertainment(item);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Family Bowling Lane / VIP Pod</span>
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

export default FamilyEntertainment;
