import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ChevronRight,
  Sparkles,
  Heart,
  Waves,
  Gamepad2,
  UtensilsCrossed,
  Calculator,
  Compass,
  Laptop
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyHero20 } from './familyImagesData';

const quickLinks = [
  { label: 'Family Suites', target: 'family-rooms' },
  { label: 'Night Festivities', target: 'family-nightlife' },
  { label: 'Grand Buffets', target: 'family-dining' },
  { label: 'Bakery & Gelato', target: 'family-cafe' },
  { label: 'Price Calculator', target: 'family-pricing' },
  { label: 'Splash Waterpark', target: 'family-pools' },
  { label: 'Kids Club', target: 'family-kidsclub' },
  { label: 'Gaming & VR', target: 'family-entertainment' },
  { label: 'Parent Workspaces', target: 'family-workspaces' },
  { label: 'Family Adventures', target: 'family-adventures' },
  { label: 'Family Concierge', target: 'family-faq' }
];

const FamilyHero = ({ onOpenBookingModal }) => {
  const scrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 sm:py-32 bg-stone-950 text-white overflow-hidden min-h-[740px] flex items-center">
      {/* 20-Photo Auto Slideshow Background */}
      <div className="absolute inset-0 z-0">
        <FamilyImageSlideshow
          images={familyHero20}
          interval={2200}
          alt="Luxury Family Resort & Waterpark"
          overlayGradient="from-stone-950 via-stone-950/75 to-stone-950/85"
          showControls={false}
          showBadge={false}
          showCounter={true}
          showDots={true}
          className="opacity-40 scale-105"
        />
        {/* Warm Emerald & Gold Ambient Lighting */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/12 rounded-full blur-[170px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb & Trust Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/90 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Link to="/" className="hover:text-emerald-200 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-300">Room Categories</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-white">Family Luxury Suites</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-medium backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>🌴 Interconnected Suites · Kids Waterpark · Certified Childcare</span>
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Where Every Generation Discovers{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
            Pure Paradise
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-3xl mx-auto font-light leading-relaxed">
          From splash waterparks, teen VR gaming, and kids adventure clubs to quiet parent co-working suites and seaside family feasting — crafted so parents, kids, and grandparents all thrive together.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (onOpenBookingModal) {
                onOpenBookingModal({ roomTitle: 'Family Luxury Resort Experience', category: 'family' });
              }
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>Plan Your Family Holiday</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('family-pricing')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <Calculator className="w-4 h-4 text-amber-300" />
            <span>Calculate Family Packages & Prices</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('family-rooms')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Explore Suites</span>
          </button>
        </div>

        {/* Quick Jump Chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
          <span className="text-xs text-stone-400 font-medium">Quick Jump:</span>
          {quickLinks.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSection(item.target)}
              className="px-3 py-1 rounded-lg bg-stone-900/80 hover:bg-emerald-600 hover:text-white text-stone-300 text-xs border border-stone-800 transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 4 Pillars Stat Bar */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-center shadow-2xl">
          <div className="p-3">
            <div className="font-serif text-3xl font-bold text-emerald-400">4 Stays</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Connecting Suites & Villas</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-emerald-400">100%</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Certified Child Care</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-emerald-400">Waterpark</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">4 Slides & Zero-Entry Pool</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-emerald-400">24 / 7</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Family Butler Concierge</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyHero;
