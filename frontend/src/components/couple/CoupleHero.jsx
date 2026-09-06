import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  ChevronRight,
  Wifi,
  Sparkles,
  Star,
  ArrowRight,
  Coffee,
  Waves,
  Music,
  MapPin
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { coupleHero20 } from './coupleImagesData';

const quickLinks = [
  { label: 'Romantic Suites', target: 'couple-rooms' },
  { label: 'Night Parties', target: 'couple-nightlife' },
  { label: 'Candlelit Dining', target: 'couple-dining' },
  { label: 'Artisan Café', target: 'couple-cafe' },
  { label: 'Couples Spa', target: 'couple-spa' },
  { label: 'Private Pools', target: 'couple-pool' },
  { label: 'Adventures', target: 'couple-adventures' },
  { label: 'Entertainment', target: 'couple-entertainment' },
  { label: 'Workspaces', target: 'couple-workspaces' },
  { label: 'Love Stories', target: 'couple-reviews' },
  { label: 'FAQ & Concierge', target: 'couple-faq' },
];

const CoupleHero = ({ onOpenBookingModal }) => {
  const scrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 sm:py-32 bg-stone-950 text-white overflow-hidden min-h-[720px] flex items-center">
      {/* Cinematic Slideshow Background */}
      <div className="absolute inset-0 z-0">
        <CoupleImageSlideshow
          images={coupleHero20}
          interval={2200}
          alt="Romantic Couple Suite & Resort"
          overlayGradient="from-stone-950 via-stone-950/75 to-stone-950/85"
          showControls={false}
          showBadge={false}
          showCounter={true}
          showDots={true}
          className="opacity-40 scale-105"
        />
        {/* Rose Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-500/12 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb & Status Tag */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/90 border border-rose-400/40 text-rose-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Link to="/" className="hover:text-rose-200 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-stone-300">Room Categories</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-white">Couple Deluxe Suites</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-medium backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
            <span>❤️ Rose Petal Turndowns · Private Jacuzzi · Candlelit Dining</span>
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Where Every Moment Becomes a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400">
            Timeless Memory
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-3xl mx-auto font-light leading-relaxed">
          Luxuriously crafted couple sanctuaries featuring private jacuzzis, rose petal turndowns, candlelit oceanview dining, couples' spa rituals, and rooftop sunset cocktail bars — designed entirely for two.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              if (onOpenBookingModal) {
                onOpenBookingModal({ roomTitle: 'Couple Romantic Suite Experience', category: 'couple' });
              }
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Book Your Romantic Stay</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('couple-rooms')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span>Explore Suites</span>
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
              className="px-3 py-1 rounded-lg bg-stone-900/80 hover:bg-rose-600 hover:text-white text-stone-300 text-xs border border-stone-800 transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 4 Couple Pillars Stat Bar */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-center shadow-2xl">
          <div className="p-3">
            <div className="font-serif text-3xl font-bold text-rose-400">4 Suites</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Curated for Couples</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-rose-400">Private</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Jacuzzi & Plunge Pool</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-rose-400">24 / 7</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Concierge Romance Team</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-rose-400">∞</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Unforgettable Memories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleHero;

