import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ChevronRight,
  Wifi,
  Tv,
  Beer,
  Zap,
  Flame,
  ArrowRight,
  ShieldCheck,
  Gamepad2,
  Clock,
  Users
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import { bachelorHero20 } from './bachelorImagesData';

const quickLinks = [
  { label: 'High-Tech Lofts', target: 'rooms-showcase' },
  { label: 'Rooftop DJ Lounge', target: 'nightlife' },
  { label: '24/7 Craft Pub & Grills', target: 'dining-fuel' },
  { label: '1 Gbps Workspaces', target: 'workspaces' },
  { label: 'Gaming & VR Arena', target: 'gaming-arena' },
  { label: 'Squad Cost Splitter', target: 'squad-calculator' }
];

const BachelorHero = ({ onOpenBookingModal }) => {
  const scrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-stone-950 text-white overflow-hidden min-h-[700px] flex items-center">
      {/* 20-Photo Auto-Changing Cinematic Hero Slideshow */}
      <div className="absolute inset-0 z-0">
        <BachelorImageSlideshow
          images={bachelorHero20}
          interval={2000}
          alt="Bachelor High Tech Suite & Resort"
          overlayGradient="from-stone-950 via-stone-950/80 to-stone-950/90"
          showControls={false}
          showBadge={false}
          showCounter={true}
          showDots={true}
          className="opacity-35 scale-105"
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/15 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumbs & Status Tag */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/90 border border-amber-500/40 text-amber-400 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-300">Room Categories</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-white">Bachelor Lofts & Suites</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-medium backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>⚡ Zero Curfew &bull; 1 Gbps Fiber &bull; PS5 Pro Suites</span>
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Engineered for Bachelors, Nomads & Squad Getaways
        </h1>

        <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-3xl mx-auto font-light leading-relaxed">
          High-tech loft living equipped with 1 Gbps fiber, PS5 Pro gaming arenas, 24/7 craft burger bars, rooftop sunset pool DJ sessions, and cold-plunge hangover recovery.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (onOpenBookingModal) {
                onOpenBookingModal({
                  roomTitle: 'Bachelor High-Tech Loft Experience',
                  category: 'batchelor'
                });
              }
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Book Your Bachelor Stay</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('squad-calculator')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>Squad Cost Splitter</span>
          </button>
        </div>

        {/* Quick Nav Chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
          <span className="text-xs text-stone-400 font-medium">Quick Jump:</span>
          {quickLinks.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSection(item.target)}
              className="px-3 py-1 rounded-lg bg-stone-900/80 hover:bg-amber-600 hover:text-white text-stone-300 text-xs border border-stone-800 transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 4 Core Bachelor Pillars Stat Bar */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-center shadow-2xl">
          <div className="p-3">
            <div className="font-serif text-3xl font-bold text-amber-400">1 Gbps</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Ultra-Low Latency Fiber</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">PS5 Pro</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">4K OLED In-Room Gaming</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">24 / 7</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Craft Pub & Midnight Food</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">0 Curfew</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">100% Freedom & VIP Access</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorHero;
