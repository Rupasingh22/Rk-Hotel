import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Search,
  ChevronRight,
  ShieldCheck,
  Clock,
  Crown,
  PhoneCall,
  CalendarCheck,
  ArrowRight,
  Camera
} from 'lucide-react';
import { heroGallery20 } from './serviceImagesData';

const quickTags = [
  { label: 'Ayurvedic Spa & Hydrotherapy', category: 'spa' },
  { label: 'Michelin Private Dining', category: 'dining' },
  { label: 'Maybach & Helipad Transfer', category: 'mobility' },
  { label: '24/7 Dedicated Butler', category: 'butler' },
  { label: 'Sunset Yacht Charter', category: 'mobility' },
  { label: 'Royal Beach Weddings', category: 'events' }
];

const ServicesHero = ({ searchTerm, setSearchTerm, onSelectQuickCategory, onOpenBookingModal }) => {
  const [localSearch, setLocalSearch] = useState(searchTerm || '');
  const [bgIndex, setBgIndex] = useState(0);

  // Auto-rotating hero background every 1 second (1000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroGallery20.length);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (setSearchTerm) {
      setSearchTerm(localSearch);
    }
    const directoryEl = document.getElementById('services-directory');
    if (directoryEl) {
      directoryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-stone-950 text-white overflow-hidden">
      {/* 20-Image Automatic Background Slideshow changing every 1 second */}
      <div className="absolute inset-0 z-0">
        {heroGallery20.map((imgUrl, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              idx === bgIndex ? 'opacity-35 scale-105' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          >
            <img
              src={imgUrl}
              alt={`RK Hotel Luxury Heritage view ${idx + 1}`}
              className="w-full h-full object-cover object-center"
              loading={idx < 4 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/90 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb, Live Concierge Badge & 1-Sec Live Counter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/80 border border-amber-500/40 text-amber-400 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Link to="/" className="hover:text-amber-300 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-white">Services & Experiences</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-medium backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>VIP Concierge Online • ~3 Min Response</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900/80 border border-amber-500/40 text-amber-300 text-xs backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            <span>Live Photo {bgIndex + 1} of 20 (Auto 1s)</span>
          </div>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          World-Class Services, Crafted for Perfection
        </h1>

        <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
          From British Guild-trained 24/7 personal butlers to royal hydrotherapy wellness and private helicopter transfers, immerse yourself in uncompromising luxury tailored to your every whim.
        </p>

        {/* Live Search & Quick Action Bar */}
        <div className="mt-10 max-w-2xl mx-auto">
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex items-center bg-stone-900/90 backdrop-blur-md border border-stone-700 focus-within:border-amber-500 rounded-2xl p-2 shadow-2xl transition-all"
          >
            <div className="pl-3 text-stone-400">
              <Search className="w-5 h-5 text-amber-400" />
            </div>
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                if (setSearchTerm) setSearchTerm(e.target.value);
              }}
              placeholder="Search services (e.g., Ayurvedic Spa, Yacht, Butler, Wine Cellar)..."
              className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder-stone-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Explore</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Filter Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-stone-400 font-medium">Popular Inquiries:</span>
            {quickTags.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (onSelectQuickCategory) onSelectQuickCategory(tag.category);
                  const dirEl = document.getElementById('services-directory');
                  if (dirEl) dirEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-3 py-1 rounded-lg bg-stone-800/80 hover:bg-amber-600 hover:text-white text-stone-300 text-xs border border-stone-700/60 transition-all cursor-pointer"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Core Pillars Stat Strip */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-center shadow-2xl">
          <div className="p-3">
            <div className="font-serif text-3xl font-bold text-amber-400">24 / 7</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Dedicated Butler Care</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">40+</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Bespoke Experiences</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">3</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Michelin Star Chefs</div>
          </div>
          <div className="p-3 border-l border-stone-800">
            <div className="font-serif text-3xl font-bold text-amber-400">100%</div>
            <div className="text-xs text-stone-300 font-semibold mt-0.5">Delight Guarantee</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesHero;
